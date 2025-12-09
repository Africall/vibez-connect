import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import getIceServers from '@/lib/webrtc/iceServers';

type PeerInstance = any;

export function useWebRTC(userId: string | null) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const peerRef = useRef<PeerInstance | null>(null);
  const channelRef = useRef<any | null>(null);

  useEffect(() => {
    return () => {
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initLocalStream = async () => {
    if (localStream) return localStream;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setLocalStream(s);
      return s;
    } catch (err) {
      console.error('getUserMedia error', err);
      throw err;
    }
  };

  const joinMatchChannel = (matchId: string) => {
    if (channelRef.current) return channelRef.current;
    const chan = supabase.channel(`mtaaloop:match:${matchId}`);

    chan.on('broadcast', { event: 'signal' }, (payload: any) => {
      try {
        const msg = payload.payload;
        if (!msg) return;
        if (msg.from === userId) return; // ignore own messages
        if (peerRef.current) {
          // signal the peer with the raw data object
          peerRef.current.signal(msg.data);
        } else {
          // create a non-initiator peer and then signal
          createPeer(false, matchId).then(() => {
            if (peerRef.current) peerRef.current.signal(msg.data);
          });
        }
      } catch (e) {
        console.error('signal handler error', e);
      }
    });

    chan.subscribe();
    channelRef.current = chan;
    return chan;
  };

  const sendSignal = async (matchId: string, data: any) => {
    const chan = channelRef.current || joinMatchChannel(matchId);
    if (!chan) return;
    try {
      await chan.send({
        type: 'broadcast',
        event: 'signal',
        payload: {
          from: userId,
          matchId,
          data,
          ts: new Date().toISOString(),
        },
      });
    } catch (e) {
      console.error('sendSignal error', e);
    }
  };


  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream();
    // Dynamically import simple-peer to ensure browser polyfills (like `global`) run first
    const SimplePeerModule = await import('simple-peer');
    const SimplePeer = (SimplePeerModule && (SimplePeerModule as any).default) || SimplePeerModule;
    const peer = new SimplePeer({
      initiator,
      trickle: true,
      stream,
      config: { iceServers: getIceServers() },
    });

    peer.on('signal', (data: any) => {
      // data is the SDP or candidate object
      sendSignal(matchId, data);
    });

    peer.on('stream', (remote: MediaStream) => {
      setRemoteStream(remote);
    });

    peer.on('error', (err: any) => {
      console.error('Peer error', err);
    });

    peer.on('close', () => {
      cleanup();
    });

    peerRef.current = peer;
    return peer;
  };

  const startCall = async (matchId: string) => {
    joinMatchChannel(matchId);
    await createPeer(true, matchId);
  };

  const answerCall = async (matchId: string) => {
    joinMatchChannel(matchId);
    await createPeer(false, matchId);
  };

  const hangup = () => {
    if (peerRef.current) {
      try {
        peerRef.current.destroy();
      } catch (e) {
        console.warn('peer destroy failed', e);
      }
      peerRef.current = null;
    }
    cleanup();
  };

  const cleanup = () => {
    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current);
      } catch (e) {
        // ignore
      }
      channelRef.current = null;
    }

    if (peerRef.current) {
      try {
        peerRef.current.destroy();
      } catch (e) {
        // ignore
      }
      peerRef.current = null;
    }

    if (localStream) {
      try {
        localStream.getTracks().forEach((t) => t.stop());
      } catch (e) {
        // ignore
      }
      setLocalStream(null);
    }

    setRemoteStream(null);
  };

  return {
    localStream,
    remoteStream,
    startCall,
    answerCall,
    hangup,
    initLocalStream,
  };
}

export default useWebRTC;
