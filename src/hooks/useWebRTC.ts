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

  const joinMatchChannel = async (matchId: string) => {
    if (channelRef.current && matchIdRef.current === matchId) return channelRef.current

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
        if (data.type !== 'offer') return
        const peer = await createPeer(false, matchId)
        peer.signal(data)
        return
      }

      peerRef.current.signal(data)
    })

    chan.on('broadcast', { event: 'message' }, ({ payload }: any) => {
      if (!payload || payload.from === userIdRef.current) return
      if (payload.matchId !== matchIdRef.current) return
      setMessages(p => [...p, { ...payload, sender: 'them' }])
    })

    chan.subscribe()
    return chan
  }

  const sendSignal = async (matchId: string, data: any) => {
    if (!channelRef.current) return
    await channelRef.current.send(
      {
        type: 'broadcast',
        event: 'signal',
        payload: { from: userIdRef.current, matchId, data },
      },
      { method: 'httpSend' }
    )
  }

  /* ---------------- PEER ---------------- */

  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream()
    const iceServers = await getIceServers(matchId)
    const SimplePeer = (await import('simple-peer')).default

    const peer = new SimplePeer({
      initiator,
      trickle: true, // ✅ MUST be true
      stream,
      config: {
        iceServers,
        iceTransportPolicy: 'all', // ✅ allow host → srflx → relay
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
  }

  const softReset = (stopMedia: boolean) => {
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

    setRemoteStream(null)

    if (stopMedia && localStream) {
      localStream.getTracks().forEach(t => t.stop())
      setLocalStream(null)
    }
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
