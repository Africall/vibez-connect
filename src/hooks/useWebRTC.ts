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

  const userIdRef = useRef<string | null>(userId)
  const matchIdRef = useRef<string | null>(null)
  const pendingSignalsRef = useRef<any[]>([])

  useEffect(() => {
    userIdRef.current = userId
  }, [userId])

  useEffect(() => {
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
        if (!done) resolve()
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
    if (channelRef.current && matchIdRef.current === matchId) {
      return channelRef.current
    }

    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current)
      } catch {}
      channelRef.current = null
    }

    const chan = supabase.channel(`mtaaloop:match:${matchId}`)
    channelRef.current = chan

    chan.on('broadcast', { event: 'signal' }, async ({ payload }: any) => {
      if (!payload) return
      if (payload.from === userIdRef.current) return
      if (payload.matchId !== matchIdRef.current) return

      const data = payload.data
      if (!data) return

      if (!peerRef.current) {
        if (data.type === 'offer') {
          await createPeer(false, matchId)
          peerRef.current?.signal(data)

          for (const s of pendingSignalsRef.current) {
            peerRef.current?.signal(s)
          }
          pendingSignalsRef.current = []
        } else {
          pendingSignalsRef.current.push(data)
        }
        return
      }

      peerRef.current.signal(data)
    })

    chan.on('broadcast', { event: 'message' }, ({ payload }: any) => {
      if (!payload || payload.from === userIdRef.current) return
      setMessages((p) => [...p, { ...payload, sender: 'them' }])
    })

    await ensureSubscribed(chan)
    return chan
  }

  const sendSignal = async (matchId: string, data: any) => {
    const chan = channelRef.current
    if (!chan) return

    await chan.send(
      {
        type: 'broadcast',
        event: 'signal',
        payload: {
          from: userIdRef.current,
          matchId,
          data,
        },
      },
      { method: 'httpSend' }
    )
  }

  /* ---------------- PEER ---------------- */

  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream()
    const iceServers = await getIceServers()
    const SimplePeer = (await import('simple-peer')).default

    console.log('Creating SimplePeer', { initiator, iceServers: iceServers.length })

    const peer = new SimplePeer({
      initiator,
      trickle: true,
      stream,
      config: {
        iceServers,
        iceTransportPolicy: 'relay', // 🔥 FORCE TURN
      },
    })

    peer.on('signal', (data: any) => sendSignal(matchId, data))
    peer.on('stream', (rs: MediaStream) => setRemoteStream(rs))
    peer.on('connect', () => console.log('🎉 CONNECTED'))
    peer.on('iceStateChange', (s: any) => console.log('🧊 ICE:', s))
    peer.on('error', (e: any) => console.error('💥 Peer error:', e))
    peer.on('close', () => (peerRef.current = null))

    peerRef.current = peer
    return peer
  }

  /* ---------------- PUBLIC API ---------------- */

  const startCall = async (matchId: string) => {
    matchIdRef.current = matchId
    setCurrentMatchId(matchId)
    pendingSignalsRef.current = []

    await joinMatchChannel(matchId)
    await createPeer(true, matchId)
  }

  const answerCall = async (matchId: string) => {
    matchIdRef.current = matchId
    setCurrentMatchId(matchId)
    pendingSignalsRef.current = []

    await joinMatchChannel(matchId)
    await initLocalStream()
  }

  const hangup = () => {
    try {
      peerRef.current?.destroy()
    } catch {}

    peerRef.current = null

    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current)
      } catch {}
      channelRef.current = null
    }

    if (localStream) {
      localStream.getTracks().forEach((t) => t.stop())
      setLocalStream(null)
    }

    setRemoteStream(null)
    pendingSignalsRef.current = []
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
