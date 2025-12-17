import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { getIceServers } from '@/lib/webrtc/iceServers'

type PeerInstance = any

export function useWebRTC(userId: string | null) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null)

  const peerRef = useRef<PeerInstance | null>(null)
  const channelRef = useRef<any | null>(null)

  // refs to avoid stale closures
  const userIdRef = useRef<string | null>(userId)
  const currentMatchIdRef = useRef<string | null>(null)
  const pendingSignalsRef = useRef<any[]>([]) // candidates etc before peer exists

  useEffect(() => {
    userIdRef.current = userId
  }, [userId])

  useEffect(() => {
    // warm up TURN
    getIceServers().catch(() => null)
    return () => cleanup()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const initLocalStream = async () => {
    if (localStream) return localStream
    const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    setLocalStream(s)
    return s
  }

  const ensureSubscribed = (chan: any, timeoutMs = 12000) =>
    new Promise<void>((resolve) => {
      let done = false
      const t = setTimeout(() => {
        if (!done) {
          console.warn('Realtime subscribe timeout – continuing')
          resolve()
        }
      }, timeoutMs)

      chan.subscribe((status: string) => {
        console.log('Channel subscription status:', status)
        if (status === 'SUBSCRIBED') {
          done = true
          clearTimeout(t)
          resolve()
        }
      })
    })

  const joinMatchChannel = async (matchId: string) => {
    // reuse if already on same match
    if (channelRef.current && currentMatchIdRef.current === matchId) return channelRef.current

    // remove old channel
    if (channelRef.current) {
      try {
        await supabase.removeChannel(channelRef.current)
      } catch {}
      channelRef.current = null
    }

    const chan = supabase.channel(`mtaaloop:match:${matchId}`)
    channelRef.current = chan

    console.log('Joining signaling channel:', `mtaaloop:match:${matchId}`)

    chan.on('broadcast', { event: 'signal' }, async (payload: any) => {
      const msg = payload?.payload
      if (!msg) return
      if (msg.from === userIdRef.current) return
      if (currentMatchIdRef.current !== matchId) {
        console.log('Ignoring signal for different match')
        return
      }

      const data = msg.data
      if (!data) return

      // If peer not created yet, buffer signals
      if (!peerRef.current) {
        if (data.type === 'offer') {
          console.log('📨 Got OFFER – creating responder peer…')
          await createPeer(false, matchId)

          // Apply offer first
          try {
            peerRef.current?.signal(data)
          } catch (e) {
            console.warn('Failed to apply offer:', e)
          }

          // Flush buffered candidates after peer exists
          const queued = pendingSignalsRef.current
          pendingSignalsRef.current = []
          for (const s of queued) {
            try {
              peerRef.current?.signal(s)
            } catch {}
          }
        } else {
          pendingSignalsRef.current.push(data)
          // (candidates often arrive before offer on mobile)
        }
        return
      }

      try {
        peerRef.current.signal(data)
      } catch (e) {
        console.warn('peer.signal failed:', e)
      }
    })

    chan.on('broadcast', { event: 'message' }, (payload: any) => {
      const msg = payload?.payload
      if (!msg || msg.from === userIdRef.current) return
      setMessages((p) => [
        ...p,
        { id: Date.now() + Math.random(), ...msg, sender: 'them', timestamp: new Date() },
      ])
    })

    await ensureSubscribed(chan)
    return chan
  }

  const sendSignal = async (matchId: string, data: any) => {
    const chan = channelRef.current || (await joinMatchChannel(matchId))
    if (!chan) return

    await chan.send(
      {
        type: 'broadcast',
        event: 'signal',
        payload: { from: userIdRef.current, matchId, data, ts: new Date().toISOString() },
      },
      { method: 'httpSend' }
    )
  }

  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream()
    const iceServers = await getIceServers()
    const SimplePeer = (await import('simple-peer')).default

    console.log(
      'Creating SimplePeer - initiator:',
      initiator,
      'matchId:',
      matchId,
      'ICE:',
      iceServers.length
    )

    const createPeer = async (initiator: boolean, matchId: string) => {
  const stream = await initLocalStream()
  const iceServers = await getIceServers()
  const SimplePeer = (await import('simple-peer')).default

  console.log('Creating SimplePeer - initiator:', initiator, 'ICE:', iceServers.length)

  const peer = new SimplePeer({
    initiator,
    trickle: true, // ✅ keep true
    stream,
    config: {
      iceServers,
      iceTransportPolicy: 'relay', // ✅ FORCE TURN for BOTH sides
    },
  })

  peer.on('signal', (data: any) => {
    sendSignal(matchId, data)
  })

  peer.on('stream', (rs: MediaStream) => {
    console.log('🎥 Remote stream received')
    setRemoteStream(rs)
  })

  peer.on('connect', () => console.log('🎉 CONNECTED'))

  peer.on('iceStateChange', (s: any) => console.log('🧊 ICE state:', s))

  peer.on('error', (err: any) => console.error('💥 Peer error:', err?.message || err))

  peer.on('close', () => {
    console.log('Peer closed')
    peerRef.current = null
  })

  peerRef.current = peer
  return peer
}
  }

  const startCall = async (matchId: string) => {
    cleanup(false) // don’t stop local camera before starting again
    currentMatchIdRef.current = matchId
    setCurrentMatchId(matchId)

    await joinMatchChannel(matchId)
    await createPeer(true, matchId)
  }

  const answerCall = async (matchId: string) => {
    cleanup(false)
    currentMatchIdRef.current = matchId
    setCurrentMatchId(matchId)

    await joinMatchChannel(matchId)
    await initLocalStream()

    console.log('Responder ready – waiting for offer…')
  }

  const sendMessage = async (matchId: string, text: string) => {
    const chan = channelRef.current || (await joinMatchChannel(matchId))
    if (!chan) return

    await chan.send(
      {
        type: 'broadcast',
        event: 'message',
        payload: { from: userIdRef.current, matchId, text, ts: new Date().toISOString() },
      },
      { method: 'httpSend' }
    )

    setMessages((p) => [
      ...p,
      { id: Date.now() + Math.random(), from: userIdRef.current, text, sender: 'me', timestamp: new Date() },
    ])
  }

  const hangup = () => cleanup(true)

  const cleanup = (stopMedia = true) => {
    pendingSignalsRef.current = []
    currentMatchIdRef.current = null
    setCurrentMatchId(null)

    if (peerRef.current) {
      try {
        peerRef.current.destroy()
      } catch {}
      peerRef.current = null
    }

    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current)
      } catch {}
      channelRef.current = null
    }

    setRemoteStream(null)

    if (stopMedia && localStream) {
      try {
        localStream.getTracks().forEach((t) => t.stop())
      } catch {}
      setLocalStream(null)
    }
  }

  return {
    localStream,
    remoteStream,
    messages,
    sendMessage,
    startCall,
    answerCall,
    hangup,
    initLocalStream,
    currentMatchId,
  }
}

export default useWebRTC
