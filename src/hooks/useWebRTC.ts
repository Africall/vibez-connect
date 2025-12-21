import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { getIceServers } from '@/lib/webrtc/iceServers'
import type Peer from 'simple-peer'

interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: Date;
}

interface SignalData {
  type: string;
  sdp?: string;
  candidate?: RTCIceCandidate;
}

type PeerInstance = Peer

export function useWebRTC(userId: string | null) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null)

  const peerRef = useRef<PeerInstance | null>(null)
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null)

  // 🔒 refs to avoid stale closures
  const userIdRef = useRef<string | null>(userId)
  const matchIdRef = useRef<string | null>(null)
  const pendingSignalsRef = useRef<SignalData[]>([])

  /* -------------------- LIFECYCLE -------------------- */

  useEffect(() => {
    userIdRef.current = userId
  }, [userId])

  useEffect(() => {
    // warm up TURN early
    getIceServers().catch(() => null)
    return () => hangup()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* -------------------- MEDIA -------------------- */

  const initLocalStream = async () => {
    if (localStream) return localStream
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    })
    setLocalStream(stream)
    return stream
  }

  /* -------------------- CHANNEL -------------------- */

  const ensureSubscribed = (chan: ReturnType<typeof supabase.channel>, timeout = 10000) =>
    new Promise<void>((resolve) => {
      let done = false
      const t = setTimeout(() => resolve(), timeout)

      chan.subscribe((status: string) => {
        console.log('Channel subscription status:', status)
        if (status === 'SUBSCRIBED' && !done) {
          done = true
          clearTimeout(t)
          resolve()
        }
      })
    })

  const joinMatchChannel = async (matchId: string) => {
    if (channelRef.current && matchIdRef.current === matchId) {
      return channelRef.current
    }

    // cleanup old channel
    if (channelRef.current) {
      try {
        await supabase.removeChannel(channelRef.current)
      } catch {
        // ignore
      }
      channelRef.current = null
    }

    const chan = supabase.channel(`mtaaloop:match:${matchId}`)
    channelRef.current = chan

    chan.on('broadcast', { event: 'signal' }, async ({ payload }: { payload: { from: string; matchId: string; data: SignalData } }) => {
      if (!payload) return
      if (payload.from === userIdRef.current) return
      if (payload.matchId !== matchIdRef.current) return

      const data = payload.data
      if (!data) return

      // 🧠 peer not ready → buffer
      if (!peerRef.current) {
        if (data.type === 'offer') {
          console.log('📨 Got OFFER – creating responder peer')
          const peer = await createPeer(false, matchId)

          // apply offer first
          peer.signal(data)

          // flush buffered candidates
          for (const queued of pendingSignalsRef.current) {
            peer.signal(queued)
          }
          pendingSignalsRef.current = []
        } else {
          pendingSignalsRef.current.push(data)
        }
        return
      }

      peerRef.current.signal(data)
    })

    chan.on('broadcast', { event: 'message' }, ({ payload }: { payload: { from: string; matchId: string; message: Message } }) => {
      if (!payload || payload.from === userIdRef.current) return
      if (payload.matchId !== matchIdRef.current) return

      setMessages((p) => [
        ...p,
        {
          id: Date.now() + Math.random(),
          ...payload,
          sender: 'them',
          timestamp: new Date(),
        },
      ])
    })

    await ensureSubscribed(chan)
    return chan
  }

  const sendSignal = async (matchId: string, data: SignalData) => {
    if (!channelRef.current) return

    await channelRef.current.send(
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
  }

  /* -------------------- PEER -------------------- */

  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream()
    const iceServers = await getIceServers()
    const SimplePeer = (await import('simple-peer')).default

    console.log('Creating SimplePeer', {
      initiator,
      iceServers: iceServers.length,
    })

    const peer = new SimplePeer({
      initiator,
      trickle: true, // ✅ REQUIRED
      stream,
      config: {
        iceServers,
        iceTransportPolicy: 'all', // STUN → TURN fallback
      },
    })

    peer.on('signal', (data: SignalData) => {
      console.log('WebRTC: signal generated:', data.type || 'candidate')
      sendSignal(matchId, data)
    })

    peer.on('stream', (rs: MediaStream) => {
      console.log('🎥 Remote stream received')
      setRemoteStream(rs)
    })

    peer.on('connect', () => {
      console.log('🎉 WEBRTC CONNECTED')
    })

    peer.on('iceStateChange', (s: string) => {
      console.log('🧊 ICE:', s)
    })

    peer.on('error', (e: Error) => {
      console.error('💥 Peer error:', e?.message || e)
    })

    peer.on('close', () => {
      console.log('Peer closed')
      peerRef.current = null
    })

    peerRef.current = peer
    return peer
  }

  /* -------------------- PUBLIC API -------------------- */

  const startCall = async (matchId: string) => {
    softReset(false)
    matchIdRef.current = matchId
    setCurrentMatchId(matchId)
    pendingSignalsRef.current = []

    await joinMatchChannel(matchId)
    await createPeer(true, matchId)
  }

  const answerCall = async (matchId: string) => {
    softReset(false)
    matchIdRef.current = matchId
    setCurrentMatchId(matchId)
    pendingSignalsRef.current = []

    await joinMatchChannel(matchId)
    await initLocalStream()

    console.log('Responder ready — waiting for offer…')
  }

  const softReset = (stopMedia: boolean) => {
    try {
      peerRef.current?.destroy()
    } catch {
      // ignore
    }
    peerRef.current = null

    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current)
      } catch {
        // ignore
      }
      channelRef.current = null
    }

    setRemoteStream(null)

    if (stopMedia && localStream) {
      localStream.getTracks().forEach((t) => t.stop())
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
    startCall,
    answerCall,
    hangup,
    initLocalStream,
    currentMatchId,
  }
}

export default useWebRTC
