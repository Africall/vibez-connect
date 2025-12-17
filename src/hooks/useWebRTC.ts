import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getIceServers } from '@/lib/webrtc/iceServers';

type PeerInstance = any;

export function useWebRTC(userId: string | null) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);

  const peerRef = useRef<PeerInstance | null>(null);
  const channelRef = useRef<any | null>(null);

  // Avoid stale closures
  const currentMatchIdRef = useRef<string | null>(null);
  const userIdRef = useRef<string | null>(userId);

  // Buffer early candidates until we create responder peer from offer
  const pendingSignalsRef = useRef<any[]>([]);

  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);

  useEffect(() => {
    // Pre-warm ICE fetch (optional)
    getIceServers().catch(() => null);

    // Full cleanup on unmount
    return () => {
      fullCleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* -------------------- MEDIA -------------------- */

  const initLocalStream = async () => {
    if (localStream) return localStream;
    const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    setLocalStream(s);
    return s;
  };

  /* -------------------- CHANNEL -------------------- */

  const ensureSubscribed = (chan: any, timeout = 12000) =>
    new Promise<void>((resolve) => {
      let done = false;
      const t = setTimeout(() => {
        if (!done) {
          console.warn('Realtime subscribe timeout – continuing');
          resolve();
        }
      }, timeout);

      chan.subscribe((status: string) => {
        console.log('Channel subscription status:', status);
        if (status === 'SUBSCRIBED') {
          done = true;
          clearTimeout(t);
          resolve();
        }
      });
    });

  const leaveChannel = async () => {
    if (!channelRef.current) return;
    try {
      await supabase.removeChannel(channelRef.current);
    } catch {}
    channelRef.current = null;
  };

  const joinMatchChannel = async (matchId: string) => {
    // If already joined same match channel, reuse it
    if (channelRef.current && currentMatchIdRef.current === matchId) return channelRef.current;

    // Leave old channel cleanly
    await leaveChannel();

    const chan = supabase.channel(`mtaaloop:match:${matchId}`);
    console.log('Joining signaling channel:', `mtaaloop:match:${matchId}`);

    chan.on('broadcast', { event: 'signal' }, async (payload: any) => {
      const msg = payload?.payload;
      if (!msg) return;

      // ignore own
      if (msg.from === userIdRef.current) return;

      // ✅ IMPORTANT: do not reject correct match
      if (currentMatchIdRef.current !== matchId) {
        console.log('Ignoring signal for different match', {
          gotFor: matchId,
          current: currentMatchIdRef.current,
        });
        return;
      }

      const data = msg.data;
      if (!data) return;

      // If we don't have a peer yet, buffer until offer arrives
      if (!peerRef.current) {
        if (data.type === 'offer') {
          console.log('📨 Got OFFER – creating responder peer…');

          await createPeer(false, matchId);

          // Apply offer first
          try {
            peerRef.current?.signal(data);
          } catch (e) {
            console.warn('Failed to signal offer:', e);
          }

          // Flush buffered candidates
          for (const q of pendingSignalsRef.current) {
            try {
              peerRef.current?.signal(q);
            } catch {}
          }
          pendingSignalsRef.current = [];
        } else {
          pendingSignalsRef.current.push(data);
          console.log('Queued early signal:', data.type || 'candidate');
        }
        return;
      }

      // Normal path
      try {
        peerRef.current.signal(data);
      } catch (e) {
        console.warn('peer.signal failed:', e);
      }
    });

    chan.on('broadcast', { event: 'message' }, (payload: any) => {
      const msg = payload?.payload;
      if (!msg || msg.from === userIdRef.current) return;
      setMessages((p) => [...p, { ...msg, sender: 'them' }]);
    });

    channelRef.current = chan;
    await ensureSubscribed(chan);
    return chan;
  };

  /* -------------------- SIGNAL -------------------- */

  const sendSignal = async (matchId: string, data: any) => {
    const chan = channelRef.current || (await joinMatchChannel(matchId));
    if (!chan) return;

    try {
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
      );
    } catch (e) {
      console.error('sendSignal failed:', e);
    }
  };

  /* -------------------- PEER -------------------- */

  const resetPeer = () => {
    pendingSignalsRef.current = [];
    setRemoteStream(null);

    if (peerRef.current) {
      try {
        peerRef.current.destroy();
      } catch {}
      peerRef.current = null;
    }
  };

  const createPeer = async (initiator: boolean, matchId: string, forceRelay = true) => {
    const stream = await initLocalStream();
    const iceServers = await getIceServers();

    const SimplePeer = (await import('simple-peer')).default;

    console.log('Creating SimplePeer', initiator ? '(initiator)' : '(responder)', 'relay:', forceRelay);

    const peer = new SimplePeer({
      initiator,
      trickle: true,
      stream,
      config: {
        iceServers,
        iceTransportPolicy: forceRelay ? 'relay' : 'all',
      },
    });

    peer.on('signal', (data: any) => {
      console.log('WebRTC signal:', data.type || 'candidate');
      sendSignal(matchId, data);
    });

    peer.on('stream', (rs: MediaStream) => {
      console.log('🎥 Remote stream received');
      setRemoteStream(rs);
    });

    peer.on('connect', () => {
      console.log('🎉 WebRTC CONNECTED');
    });

    peer.on('iceStateChange', (s: any) => {
      console.log('🧊 ICE state:', s);
    });

    peer.on('error', (err: any) => {
      console.error('💥 Peer error:', err?.message || err);
    });

    peer.on('close', () => {
      console.log('Peer closed');
      resetPeer();
    });

    peerRef.current = peer;
    return peer;
  };

  /* -------------------- PUBLIC API -------------------- */

  const startCall = async (matchId: string) => {
    // ✅ FIRST: reset old peer/channel state but DO NOT wipe matchId
    resetPeer();
    await leaveChannel();

    // ✅ THEN set match id
    currentMatchIdRef.current = matchId;
    setCurrentMatchId(matchId);

    await joinMatchChannel(matchId);

    // initiator creates peer immediately (creates offer)
    await createPeer(true, matchId);
  };

  const answerCall = async (matchId: string) => {
    // ✅ FIRST: reset old peer/channel state but DO NOT wipe matchId
    resetPeer();
    await leaveChannel();

    // ✅ THEN set match id
    currentMatchIdRef.current = matchId;
    setCurrentMatchId(matchId);

    await joinMatchChannel(matchId);

    // responder waits for offer (peer created on offer)
    await initLocalStream();
    console.log('Responder ready – waiting for offer…');
  };

  const hangup = async () => {
    // full hangup: peer + channel + streams
    await fullCleanup();
  };

  const fullCleanup = async () => {
    pendingSignalsRef.current = [];
    currentMatchIdRef.current = null;
    setCurrentMatchId(null);

    resetPeer();
    await leaveChannel();

    if (localStream) {
      try {
        localStream.getTracks().forEach((t) => t.stop());
      } catch {}
      setLocalStream(null);
    }

    setRemoteStream(null);
  };

  return {
    localStream,
    remoteStream,
    messages,
    startCall,
    answerCall,
    hangup,
    initLocalStream,
    currentMatchId,
  };
}

export default useWebRTC;
