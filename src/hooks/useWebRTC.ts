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

  // Refs to avoid stale closures
  const userIdRef = useRef<string | null>(userId)
  const matchIdRef = useRef<string | null>(null)

  useEffect(() => {
    userIdRef.current = userId
  }, [userId])

  useEffect(() => {
    // warm up TURN
    getIceServers().catch(() => null)
    return () => hangup()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ---------------- MEDIA ---------------- */

  const initLocalStream = async () => {
    if (localStream) return localStream
    const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    setLocalStream(s)
    return s
  }

  /* ---------------- CHANNEL ---------------- */

  const ensureSubscribed = (chan: any, timeoutMs = 12000) =>
    new Promise<void>((resolve) => {
      let done = false
      const t = setTimeout(() => {
        if (!done) {
          console.warn('Realtime subscribe timeout – continuing anyway')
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
    // reuse if already in same match
    if (channelRef.current && matchIdRef.current === matchId) return channelRef.current

    // remove old channel
    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current)
      } catch {}
      channelRef.current = null
    }

    const chan = supabase.channel(`mtaaloop:match:${matchId}`)
    channelRef.current = chan

    console.log('Joining signaling channel:', `mtaaloop:match:${matchId}`)

    // --- SIGNALS ---
    chan.on('broadcast', { event: 'signal' }, async ({ payload }: any) => {
      const msg = payload
      if (!msg) return
      if (msg.from === userIdRef.current) return
      if (msg.matchId !== matchIdRef.current) return

      const data = msg.data
      if (!data) return

      // If peer doesn't exist yet, responder creates peer ONLY on offer
      if (!peerRef.current) {
        if (data.type !== 'offer') {
          // With trickle:false, we expect offer first anyway
          console.log('No peer yet; ignoring non-offer signal:', data.type)
          return
        }

        console.log('📨 Got OFFER - creating responder peer…')
        const peer = await createPeer(false, matchId)

        // Apply offer immediately
        try {
          peer.signal(data)
        } catch (e) {
          console.warn('Failed to apply offer:', e)
        }

        return
      }

      // Normal path: peer exists
      try {
        peerRef.current.signal(data)
      } catch (e) {
        console.warn('peer.signal failed:', e)
      }
    })

    // --- CHAT ---
    chan.on('broadcast', { event: 'message' }, ({ payload }: any) => {
      const msg = payload
      if (!msg || msg.from === userIdRef.current) return
      if (msg.matchId !== matchIdRef.current) return

      setMessages((p) => [
        ...p,
        {
          id: Date.now() + Math.random(),
          ...msg,
          sender: 'them',
          timestamp: new Date(),
        },
      ])
    })

    await ensureSubscribed(chan)
    return chan
  }

  const sendSignal = async (matchId: string, data: any) => {
    const chan = channelRef.current || (await joinMatchChannel(matchId))
    if (!chan) return

    try {
      await chan.send(
        {
          type: 'broadcast',
          event: 'signal',
          payload: {
            from: userIdRef.current,
            matchId,
            data,
            ts: new Date().toISOString(),
          },
        },
        { method: 'httpSend' }
      )
    } catch (e) {
      console.error('sendSignal failed:', e)
    }
  }

  const sendMessage = async (matchId: string, text: string) => {
    const chan = channelRef.current || (await joinMatchChannel(matchId))
    if (!chan) return

    try {
      await chan.send(
        {
          type: 'broadcast',
          event: 'message',
          payload: {
            from: userIdRef.current,
            matchId,
            text,
            ts: new Date().toISOString(),
          },
        },
        { method: 'httpSend' }
      )

      setMessages((p) => [
        ...p,
        {
          id: Date.now() + Math.random(),
          from: userIdRef.current,
          matchId,
          text,
          sender: 'me',
          timestamp: new Date(),
        },
      ])
    } catch (e) {
      console.error('sendMessage failed:', e)
    }
  }

  /* ---------------- PEER ---------------- */

  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream()
    const iceServers = await getIceServers()
    const SimplePeer = (await import('simple-peer')).default

    console.log('Creating SimplePeer', { initiator, iceServers: iceServers.length })

    const peer = new SimplePeer({
      initiator,
      trickle: false, // ✅ CRITICAL: stable on mobile + cross-network
      stream,
      config: {
        iceServers,
        iceTransportPolicy: 'relay', // ✅ force TURN for cross-network reliability
      },
    })

    peer.on('signal', (data: any) => {
      console.log('WebRTC: signal generated:', data?.type || 'candidate')
      sendSignal(matchId, data)
    })

    peer.on('stream', (rs: MediaStream) => {
      console.log('🎥 Remote stream received')
      setRemoteStream(rs)
    })

    peer.on('connect', () => console.log('🎉 CONNECTED'))
    peer.on('iceStateChange', (s: any) => console.log('🧊 ICE:', s))
    peer.on('error', (e: any) => console.error('💥 Peer error:', e?.message || e))

    peer.on('close', () => {
      console.log('Peer closed')
      peerRef.current = null
    })

    peerRef.current = peer
    return peer
  }

  /* ---------------- PUBLIC API ---------------- */

  const startCall = async (matchId: string) => {
    // cleanup previous but keep camera
    softReset(false)

    matchIdRef.current = matchId
    setCurrentMatchId(matchId)

    await joinMatchChannel(matchId)
    await createPeer(true, matchId)
  }

  const answerCall = async (matchId: string) => {
    softReset(false)

    matchIdRef.current = matchId
    setCurrentMatchId(matchId)

    await joinMatchChannel(matchId)
    await initLocalStream()

    console.log('Responder ready — waiting for offer...')
  }

  const softReset = (stopMedia: boolean) => {
    // destroy peer
    try {
      peerRef.current?.destroy()
    } catch {}
    peerRef.current = null

    // remove channel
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

    setMessages([])
  }

  const hangup = () => {
    softReset(true)
    matchIdRef.current = null
    setCurrentMatchId(null)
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
