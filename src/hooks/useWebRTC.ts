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

  // ✅ refs prevent stale closure bugs
  const currentMatchIdRef = useRef<string | null>(null);
  const userIdRef = useRef<string | null>(userId);

  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);

  // warm ICE cache (optional)
  useEffect(() => {
    getIceServers().catch(() => null);
    return () => cleanup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initLocalStream = async () => {
    if (localStream) return localStream;
    const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    setLocalStream(s);
    return s;
  };

  const ensureSubscribed = (chan: any, timeoutMs = 12000) =>
    new Promise<boolean>((resolve) => {
      let done = false;

      const t = setTimeout(() => {
        if (done) return;
        done = true;
        console.warn('Realtime subscribe timeout (continuing)');
        resolve(false);
      }, timeoutMs);

      chan.subscribe((status: string) => {
        console.log('Channel subscription status:', status);

        if (status === 'SUBSCRIBED') {
          if (done) return;
          done = true;
          clearTimeout(t);
          resolve(true);
        }

        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
          if (done) return;
          done = true;
          clearTimeout(t);
          resolve(false);
        }
      });
    });

  const joinMatchChannel = async (matchId: string) => {
    // if already on this match, reuse
    if (channelRef.current && currentMatchIdRef.current === matchId) {
      return channelRef.current;
    }

    // if channel exists for different match, remove it
    if (channelRef.current && currentMatchIdRef.current !== matchId) {
      try {
        await supabase.removeChannel(channelRef.current);
      } catch {}
      channelRef.current = null;
    }

    const chan = supabase.channel(`mtaaloop:match:${matchId}`);
    console.log('Joining signaling channel:', `mtaaloop:match:${matchId}`);

    chan.on('broadcast', { event: 'signal' }, async (payload: any) => {
      try {
        const msg = payload?.payload;
        if (!msg) return;

        const me = userIdRef.current;
        if (msg.from === me) return;

        // ✅ FIX: compare with REF not state
        if (currentMatchIdRef.current !== matchId) {
          console.log('Ignoring signal for different match:', matchId, 'current:', currentMatchIdRef.current);
          return;
        }

        const data = msg.data;
        if (!data) return;

        // If no peer yet, only create when we get an OFFER
        if (!peerRef.current) {
          if (data.type === 'offer') {
            console.log('📨 Got OFFER - creating responder peer…');
            await createPeer(false, matchId);
            try {
              peerRef.current?.signal(data);
            } catch (e: any) {
              console.warn('Responder signal(offer) failed:', e?.message || e);
            }
          } else {
            // ignore candidates/answers if peer not created yet
            console.log('No peer yet; ignoring non-offer signal:', data.type);
          }
          return;
        }

        // Peer exists
        if (peerRef.current.destroyed) return;

        try {
          peerRef.current.signal(data);
        } catch (e: any) {
          console.warn('peer.signal error:', e?.message || e);
        }
      } catch (e) {
        console.error('signal handler error', e);
      }
    });

    chan.on('broadcast', { event: 'message' }, (payload: any) => {
      try {
        const msg = payload?.payload;
        if (!msg) return;

        const me = userIdRef.current;
        if (msg.from === me) return;

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            from: msg.from,
            text: msg.text,
            timestamp: new Date(),
            sender: 'them',
          },
        ]);
      } catch (e) {
        console.error('chat message handler error', e);
      }
    });

    chan.on('system', { event: 'channel_error' }, (err: any) => {
      console.error('Channel error:', err);
    });

    channelRef.current = chan;
    await ensureSubscribed(chan);
    return chan;
  };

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
            ts: new Date().toISOString(),
          },
        },
        { method: 'httpSend' }
      );
    } catch (e) {
      console.error('sendSignal error:', e);
    }
  };

  const sendMessage = async (matchId: string, text: string) => {
    const chan = channelRef.current || (await joinMatchChannel(matchId));
    if (!chan) return;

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
      );

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), from: userIdRef.current, text, timestamp: new Date(), sender: 'me' },
      ]);
    } catch (e) {
      console.error('sendMessage error', e);
    }
  };

  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream();
    const serversToUse = await getIceServers();

    const SimplePeer = (await import('simple-peer')).default;

    console.log('Creating SimplePeer - initiator:', initiator, 'matchId:', matchId, 'ICE:', serversToUse.length);

    const peer = new SimplePeer({
      initiator,
      trickle: true, // since you send candidates
      stream,
      config: { iceServers: serversToUse },
    });

    peer.on('signal', (data: any) => {
      console.log('WebRTC: signal generated:', data?.type || 'candidate');
      sendSignal(matchId, data);
    });

    peer.on('connect', () => {
      console.log('🎉 WebRTC connected!');
    });

    peer.on('stream', (rs: MediaStream) => {
      console.log('🎥 Remote stream received');
      setRemoteStream(rs);
    });

    peer.on('error', (err: any) => {
      console.error('💥 Peer error:', err?.message || err);
    });

    peer.on('iceStateChange', (state: any) => {
      console.log('🧊 ICE state:', state);
    });

    peer.on('iceTimeout', () => {
      console.warn('⏰ ICE timeout');
    });

    peer.on('close', () => {
      console.log('Peer closed');
      cleanup();
    });

    peerRef.current = peer;
    return peer;
  };

  const startCall = async (matchId: string) => {
    if (!userIdRef.current) return;

    // ✅ set ref FIRST so handler won’t see null
    currentMatchIdRef.current = matchId;
    setCurrentMatchId(matchId);

    // cleanup old peer
    if (peerRef.current) hangup();

    // subscribe first
    await joinMatchChannel(matchId);

    // initiator creates peer immediately (creates OFFER)
    await createPeer(true, matchId);
  };

  const answerCall = async (matchId: string) => {
    if (!userIdRef.current) return;

    // ✅ set ref FIRST so handler won’t see null
    currentMatchIdRef.current = matchId;
    setCurrentMatchId(matchId);

    if (peerRef.current) hangup();

    // responder subscribes + warms camera/mic, but waits for OFFER to create peer
    await joinMatchChannel(matchId);
    await initLocalStream();

    console.log('Responder ready — waiting for offer...');
  };

  const hangup = () => {
    if (peerRef.current) {
      try {
        peerRef.current.destroy();
      } catch {}
      peerRef.current = null;
    }
    cleanup();
  };

  const cleanup = () => {
    currentMatchIdRef.current = null;
    setCurrentMatchId(null);

    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current);
      } catch {}
      channelRef.current = null;
    }

    if (peerRef.current) {
      try {
        peerRef.current.destroy();
      } catch {}
      peerRef.current = null;
    }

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
    sendMessage,
    startCall,
    answerCall,
    hangup,
    initLocalStream,
    currentMatchId, // optional, useful for UI
  };
}

export default useWebRTC;
