import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import useWebRTC from '@/hooks/useWebRTC';
import RandomMatcher from '@/components/vibez/mtaaloop/RandomMatcher';
import VideoChat from '@/components/vibez/mtaaloop/VideoChat';
import { submitReport } from '@/lib/matchReporting';
import { supabase } from '@/integrations/supabase/client';

const RandomVideoPage: React.FC = () => {
  const { user } = useAuth();
  const { localStream, remoteStream, startCall, hangup, initLocalStream } = useWebRTC(user?.id ?? null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const matcherRef = useRef<any | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [connectedAt, setConnectedAt] = useState<number | null>(null);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  const handleMatched = async (matchId: string) => {
    setCurrentMatchId(matchId);
    try {
      // Initiate the WebRTC process as initiator
      await startCall(matchId);
      setConnectedAt(Date.now());
    } catch (e) {
      console.error('startCall error', e);
    }
  };

  const handleNext = useCallback(async () => {
    // End current call and immediately start a new search
    try {
      hangup();
    } catch (e) {
      console.warn('hangup failed', e);
    }
    setCurrentMatchId(null);
    setConnectedAt(null);
    try {
      matcherRef.current?.startSearch();
    } catch (e) {
      console.error('failed to start next search', e);
    }
  }, [hangup]);

  const toggleMute = () => {
    if (!localStream) return;
    const audioTracks = localStream.getAudioTracks();
    audioTracks.forEach((t) => (t.enabled = !t.enabled));
    setIsMuted((s) => !s);
  };

  const toggleVideo = () => {
    if (!localStream) return;
    const videoTracks = localStream.getVideoTracks();
    videoTracks.forEach((t) => (t.enabled = !t.enabled));
    setIsVideoOff((s) => !s);
  };

  const handleReport = async (reason: string, details: string) => {
    if (!user) return;
    if (!currentMatchId) {
      console.warn('No active match to report');
      return;
    }

    try {
      // Fetch match row to determine peer user id
      const { data: rows, error } = await supabase
        .from('matches')
        .select('*')
        .eq('match_id', currentMatchId)
        .limit(1);

      if (error) throw error;
      const row = rows?.[0];
      if (!row) {
        console.warn('Match row not found for reporting');
        return;
      }

      const reportedUserId = row.initiator_user_id === user.id ? row.peer_user_id : row.initiator_user_id;
      if (!reportedUserId) {
        console.warn('Could not determine reported user id');
        return;
      }

      await submitReport({
        reporterId: user.id,
        reportedUserId,
        matchId: row.id,
        reason,
        details,
      });
    } catch (e) {
      console.error('report submit error', e);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold">Random Video — Vibez</h2>
      <div className="mt-4">
        <VideoChat
          localStream={localStream}
          remoteStream={remoteStream}
          onReport={handleReport}
          compact={false}
          isMuted={isMuted}
          isVideoOff={isVideoOff}
          onEnd={() => {
            hangup();
            setCurrentMatchId(null);
            setConnectedAt(null);
          }}
        />
      </div>

      <div className="mt-4 flex gap-2 items-center">
        <RandomMatcher ref={matcherRef} onMatched={handleMatched} />
        <button
          className="btn"
          onClick={async () => {
            if (!localStream) await initLocalStream();
          }}
        >
          Enable Camera
        </button>
        <button className="btn" onClick={toggleMute}>{isMuted ? 'Unmute' : 'Mute'}</button>
        <button className="btn" onClick={toggleVideo}>{isVideoOff ? 'Turn Camera On' : 'Turn Camera Off'}</button>
        <button className="btn" onClick={handleNext}>Next</button>
        <button
          className="btn destructive"
          onClick={() => {
            hangup();
            setCurrentMatchId(null);
            setConnectedAt(null);
          }}
        >
          End
        </button>
      </div>
      {connectedAt && (
        <div className="mt-2 text-sm text-muted-foreground">Connected for: {Math.max(0, Math.floor((Date.now() - connectedAt) / 1000))}s</div>
      )}
    </div>
  );
};

export default RandomVideoPage;
