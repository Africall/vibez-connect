import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getIceServers } from '@/lib/webrtc/iceServers';
import Peer from 'peerjs';

type PeerInstance = any;

export function useWebRTC(userId: string | null) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [iceServers, setIceServers] = useState<RTCIceServer[]>([]);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const peerRef = useRef<PeerInstance | null>(null);
  const channelRef = useRef<any | null>(null);

  useEffect(() => {
    // Fetch TURN credentials on hook initialization
    getIceServers().then((servers) => {
      console.log('TURN credentials loaded for WebRTC:', servers.length, 'ICE servers');
      setIceServers(servers);
    }).catch((error) => {
      console.error('Failed to load TURN credentials, using STUN only:', error);
      // Set fallback STUN-only servers
      setIceServers([
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]);
    });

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
    console.log('Joining signaling channel:', `mtaaloop:match:${matchId}`);

    chan.on('broadcast', { event: 'signal' }, (payload: any) => {
      try {
        console.log('Received signaling message:', payload);
        const msg = payload.payload;
        if (!msg) return;
        if (msg.from === userId) {
          console.log('Ignoring own signaling message');
          return; // ignore own messages
        }
        console.log('Processing signal from user:', msg.from, 'to:', userId);

        // Only process signals if we have a peer for this match
        if (currentMatchId !== matchId) {
          console.log('Ignoring signal for different match:', matchId, 'current:', currentMatchId);
          return;
        }

        try {
          if (peerRef.current) {
            // Check if peer is destroyed before signaling
            if (peerRef.current.destroyed) {
              console.log('Peer is destroyed, ignoring signal');
              return;
            }

            // signal the peer with the raw data object
            console.log('Signaling existing peer with data:', msg.data);
            peerRef.current.signal(msg.data);
          } else {
            console.log('No peer exists, creating one and signaling with data:', msg.data);
            // Only create peer if we're the responder (received offer)
            if (msg.data.type === 'offer') {
              createPeer(false, matchId).then(() => {
                if (peerRef.current) {
                  try {
                    peerRef.current.signal(msg.data);
                  } catch (signalError) {
                    console.error('Signal error after peer creation:', signalError);
                  }
                }
              });
            }
          }
        } catch (signalError) {
          console.warn('Signal error (likely duplicate/misfired state):', signalError.message);
          // Don't destroy peer on signaling errors, just log and continue
        }
      } catch (e) {
        console.error('signal handler error', e);
      }
    });

    chan.on('broadcast', { event: 'message' }, (payload: any) => {
      try {
        console.log('Received chat message:', payload);
        const msg = payload.payload;
        if (!msg) return;
        if (msg.from === userId) {
          console.log('Ignoring own chat message');
          return; // ignore own messages
        }
        setMessages(prev => [...prev, {
          id: Date.now() + Math.random(),
          from: msg.from,
          text: msg.text,
          timestamp: new Date(),
          sender: 'them' // incoming message
        }]);
        console.log('Chat message added to messages:', msg.text);
      } catch (e) {
        console.error('chat message handler error', e);
      }
    });

    chan.on('system', { event: 'channel_error' }, (err: any) => {
      console.error('Channel error:', err);
    });

    chan.subscribe((status) => {
      console.log('Channel subscription status:', status);
    });
    channelRef.current = chan;
    return chan;
  };

  const sendSignal = async (matchId: string, data: any) => {
    const chan = channelRef.current || joinMatchChannel(matchId);
    if (!chan) {
      console.error('No signaling channel available');
      return;
    }

    try {
      // Use httpSend() explicitly to avoid the deprecation warning
      await chan.send({
        type: 'broadcast',
        event: 'signal',
        payload: {
          from: userId,
          matchId,
          data,
          ts: new Date().toISOString(),
        },
      }, { method: 'httpSend' }); // Explicitly use HTTP for reliability
      console.log('Signal sent successfully via HTTP');
    } catch (e) {
      console.error('sendSignal error:', e);
    }
  };

  const sendMessage = async (matchId: string, text: string) => {
    const chan = channelRef.current || joinMatchChannel(matchId);
    if (!chan) return;
    try {
      await chan.send({
        type: 'broadcast',
        event: 'message',
        payload: {
          from: userId,
          matchId,
          text,
          ts: new Date().toISOString(),
        },
      }, { method: 'httpSend' }); // Explicitly use HTTP for reliability
      // Add to local messages as 'me'
      setMessages(prev => [...prev, {
        id: Date.now() + Math.random(),
        from: userId,
        text,
        timestamp: new Date(),
        sender: 'me'
      }]);
      console.log('Chat message sent successfully via HTTP:', text);
    } catch (e) {
      console.error('sendMessage error', e);
    }
  };


  const createPeer = async (initiator: boolean, matchId: string) => {
    const stream = await initLocalStream();
    // Always fetch fresh ICE servers to ensure validity
    const serversToUse = await getIceServers();
    console.log('Creating SimplePeer - initiator:', initiator, 'matchId:', matchId, 'ICE servers:', serversToUse.length);
    console.log('ICE servers being used:', serversToUse);

    // Import SimplePeer dynamically to avoid build issues
    const SimplePeer = (await import('simple-peer')).default;

    const peer = new SimplePeer({
      initiator,
      trickle: true,
      stream,
      config: {
        iceServers: serversToUse
      }
    });

    peer.on('signal', (data) => {
      console.log('WebRTC: Generated signal data:', data);
      sendSignal(matchId, data);
    });

    peer.on('connect', () => {
      console.log('🎉 WebRTC: Peer connected successfully!');
    });

    peer.on('stream', (remoteStream: MediaStream) => {
      console.log('🎥 WebRTC: Received remote stream!');
      const videoTracks = remoteStream.getVideoTracks();
      const audioTracks = remoteStream.getAudioTracks();
      console.log('📊 Remote stream tracks:', {
        video: videoTracks.length,
        audio: audioTracks.length,
        videoEnabled: videoTracks[0]?.enabled,
        audioEnabled: audioTracks[0]?.enabled
      });

      if (videoTracks.length > 0) {
        console.log('✅ Video track available:', videoTracks[0].label);
      } else {
        console.log('❌ No video tracks in remote stream');
      }

      if (audioTracks.length > 0) {
        console.log('✅ Audio track available:', audioTracks[0].label);
      } else {
        console.log('❌ No audio tracks in remote stream');
      }

      setRemoteStream(remoteStream);
    });

    peer.on('error', (err) => {
      console.error('💥 WebRTC: Peer error:', err.message);
      console.error('Error details:', err);
    });

    peer.on('iceStateChange', (state: any) => {
      console.log('🧊 ICE connection state:', state);
    });

    peer.on('signalStateChange', (state: any) => {
      console.log('📡 Signal state:', state);
    });

    peer.on('iceCandidate', (candidate: any) => {
      console.log('🏔️ ICE candidate generated:', candidate ? 'Yes' : 'No candidate');
      if (candidate) {
        console.log('🏔️ Candidate details:', {
          type: candidate.type,
          protocol: candidate.protocol,
          address: candidate.address
        });
      }
    });

    peer.on('iceTimeout', () => {
      console.log('⏰ ICE timeout - connection may fail');
    });

    peer.on('iceComplete', () => {
      console.log('✅ ICE gathering complete');
    });

    peer.on('close', () => {
      console.log('WebRTC: Peer closed');
      cleanup();
    });

    peerRef.current = peer;
    return peer;
  };

  const startCall = async (matchId: string) => {
    // Prevent multiple calls for the same match
    if (currentMatchId === matchId && peerRef.current) {
      console.log('WebRTC: Call already started for match:', matchId);
      return;
    }

    console.log('WebRTC: Starting call as initiator for match:', matchId);
    setCurrentMatchId(matchId);

    // Clean up any existing connection first
    if (peerRef.current) {
      console.log('WebRTC: Cleaning up existing peer before starting new call');
      hangup();
    }

    // Join signaling channel first
    joinMatchChannel(matchId);
    await createPeer(true, matchId);
  };

  const answerCall = async (matchId: string) => {
    // Prevent multiple calls for the same match
    if (currentMatchId === matchId && peerRef.current) {
      console.log('WebRTC: Call already answered for match:', matchId);
      return;
    }

    console.log('WebRTC: Answering call for match:', matchId);
    setCurrentMatchId(matchId);

    // Clean up any existing connection first
    if (peerRef.current) {
      console.log('WebRTC: Cleaning up existing peer before answering call');
      hangup();
    }

    // Join signaling channel first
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
    setCurrentMatchId(null);

    if (channelRef.current) {
      try {
        // Remove channel asynchronously without blocking
        supabase.removeChannel(channelRef.current).catch(err => {
          console.warn('Channel removal failed:', err);
        });
      } catch (e) {
        // ignore sync errors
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
    messages,
    sendMessage,
    startCall,
    answerCall,
    hangup,
    initLocalStream,
  };
}

export default useWebRTC;
