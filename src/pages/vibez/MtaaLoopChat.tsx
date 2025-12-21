import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mic,
  MicOff,
  Video,
  VideoOff,
  MessageSquare,
  SkipForward,
  X,
  AlertTriangle,
  UserPlus,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import VideoChat from '../../components/vibez/mtaaloop/VideoChat';
import ChatSidebar from '../../components/vibez/mtaaloop/ChatSidebar';
import ReportModal from '../../components/vibez/mtaaloop/ReportModal';
import RandomMatcher from '../../components/vibez/mtaaloop/RandomMatcher';

// Types for database records
interface MatchRecord {
  id: string;
  match_id: string;
  estate_id: string;
  initiator_user_id: string;
  peer_user_id: string | null;
  status: string;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { useWebRTC } from '@/hooks/useWebRTC';
import { supabase } from '@/integrations/supabase/client';

type MatchedUser = {
  name: string;
  age: number | null;
  interests: string[];
  estate: string;
};

const MtaaLoopChat: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [isMatching, setIsMatching] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600);

  const [matchedUser, setMatchedUser] = useState<MatchedUser | null>(null);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);

  const matcherRef = useRef<unknown>(null);

  const {
    localStream,
    remoteStream,
    startCall,
    answerCall,
    hangup,
    initLocalStream,
  } = useWebRTC(user?.id || null);

  // --- init media on mount ---
  useEffect(() => {
    if (!user?.id) return;

    initLocalStream().catch(() => {
      toast({
        title: 'Camera access denied',
        description: 'Please allow camera + mic access to use video chat.',
        variant: 'destructive',
      });
    });

    return () => {
      hangup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // --- mute toggle controls local audio track ---
  useEffect(() => {
    if (!localStream) return;
    const audioTrack = localStream.getAudioTracks()?.[0];
    if (audioTrack) audioTrack.enabled = !isMuted;
  }, [isMuted, localStream]);

  // --- timer countdown while matched ---
  useEffect(() => {
    if (isMatching) return;
    if (timeRemaining <= 0) return;

    const t = setInterval(() => setTimeRemaining((p) => p - 1), 1000);
    return () => clearInterval(t);
  }, [isMatching, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEnd = useCallback(() => {
    hangup();
    if (matcherRef.current) matcherRef.current.stopSearch();
    navigate('/vibez/mtaaloop/dashboard');
  }, [hangup, navigate]);

  const handleNext = useCallback(() => {
    hangup();

    setMatchedUser(null);
    setCurrentMatchId(null);
    setIsMatching(true);
    setTimeRemaining(600);

    setTimeout(() => {
      matcherRef.current?.startSearch?.();
    }, 350);
  }, [hangup]);

  const handleMatched = useCallback(
    async (matchId: string) => {
      if (!user?.id) return;

      setCurrentMatchId(matchId);
      setIsMatching(false);

      try {
        // 1) Load match record (you must find YOUR row regardless of role)
        const { data: matchRecords, error } = await supabase
          .from('matches')
          .select('*')
          .eq('match_id', matchId);

        if (error || !matchRecords?.length) {
          console.error('Failed to fetch match:', error);
          toast({
            title: 'Match error',
            description: 'Could not load match details. Retrying…',
            variant: 'destructive',
          });
          setIsMatching(true);
          return;
        }

        // ✅ FIX: find the record that involves me (initiator OR peer)
        const myRecord = matchRecords.find(
          (r: MatchRecord) => r.initiator_user_id === user.id || r.peer_user_id === user.id
        );

        if (!myRecord) {
          console.error('No match record involving user');
          setIsMatching(true);
          return;
        }

        // Determine peer user id based on which side I am
        const iAmInitiator = myRecord.initiator_user_id === user.id;
        const peerUserId = iAmInitiator ? myRecord.peer_user_id : myRecord.initiator_user_id;

        // Safety: prevent self match
        if (peerUserId === user.id) {
          console.error('Self match detected');
          handleNext();
          return;
        }

        // 2) Start WebRTC
        // ✅ Initiator starts immediately
        // ✅ Responder joins channel & waits for offer
        if (iAmInitiator) {
          await startCall(matchId);
        } else {
          await answerCall(matchId);
        }

        // 3) Fetch peer profile
        const { data: peerProfile, error: profileError } = await supabase
          .from('mtaaloop_profiles')
          .select('*')
          .eq('user_id', peerUserId)
          .single();

        if (profileError) {
          console.warn('Peer profile missing:', profileError);
          setMatchedUser({
            name: 'Neighbor',
            age: null,
            interests: [],
            estate: 'Unknown Estate',
          });
        } else {
          setMatchedUser({
            name: peerProfile.full_name || 'Neighbor',
            age: peerProfile.age ?? null,
            interests: [],
            estate: peerProfile.estate || 'Unknown Estate',
          });
        }

        toast({
          title: 'Match found!',
          description: 'Say hi to your neighbor 👋',
        });
      } catch (err) {
        console.error('Failed to start call:', err);
        toast({
          title: 'Connection failed',
          description: 'Could not establish connection. Please try again.',
          variant: 'destructive',
        });
        setIsMatching(true);
      }
    },
    [user?.id, startCall, answerCall, toast, handleNext]
  );

  const handleReport = (reason: string, details: string) => {
    console.log('Report submitted:', reason, details);
    toast({
      title: 'Report submitted',
      description: 'Thank you for keeping our community safe.',
    });
    setShowReport(false);
    handleEnd();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Matching Overlay */}
      {isMatching && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
          <div className="text-center bg-background/90 p-8 rounded-lg">
            <div className="w-24 h-24 bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal rounded-full animate-pulse mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-2">Finding a neighbor...</h2>
            <p className="text-muted-foreground text-lg">
              Looking for someone nearby who matches your preferences
            </p>

            <RandomMatcher ref={matcherRef} onMatched={handleMatched} />

            <Button
              variant="ghost"
              className="mt-6"
              onClick={() => {
                matcherRef.current?.stopSearch?.();
                hangup();
                navigate('/vibez/mtaaloop/dashboard');
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <button
            onClick={handleEnd}
            className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>

          <div className="text-center">
            <h1 className="text-lg font-bold text-card-foreground">MtaaLoop Connect</h1>
            {matchedUser && (
              <p className="text-sm text-muted-foreground">
                {matchedUser.name}
                {matchedUser.age ? `, ${matchedUser.age}` : ''}{' '}
                {matchedUser.interests.length ? `• ${matchedUser.interests.join(', ')}` : ''}
              </p>
            )}
          </div>

          <div className="text-lg font-mono font-bold text-mtaaloop-coral">
            {formatTime(timeRemaining)}
          </div>
        </div>
      </div>

      {/* Video Chat Area */}
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <VideoChat
              localStream={localStream}
              remoteStream={remoteStream}
              isLocalVideoOff={isVideoOff}
              matchedUser={matchedUser || undefined}
            />
          </div>

          {showChat && (
            <div className="lg:col-span-1">
              <ChatSidebar />
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            variant={isMuted ? 'destructive' : 'secondary'}
            onClick={() => setIsMuted((v) => !v)}
            className="rounded-full"
          >
            {isMuted ? <MicOff className="w-5 h-5 mr-2" /> : <Mic className="w-5 h-5 mr-2" />}
            {isMuted ? 'Unmute' : 'Mute'}
          </Button>

          <Button
            size="lg"
            variant={isVideoOff ? 'destructive' : 'secondary'}
            onClick={() => setIsVideoOff((v) => !v)}
            className="rounded-full"
          >
            {isVideoOff ? (
              <VideoOff className="w-5 h-5 mr-2" />
            ) : (
              <Video className="w-5 h-5 mr-2" />
            )}
            {isVideoOff ? 'Turn On' : 'Turn Off'}
          </Button>

          <Button
            size="lg"
            variant="secondary"
            onClick={() => setShowChat((v) => !v)}
            className="rounded-full"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Chat
          </Button>

          <Button
            size="lg"
            variant="secondary"
            className="rounded-full bg-mtaaloop-teal text-mtaaloop-teal-foreground hover:bg-mtaaloop-teal/90"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Add Friend
          </Button>

          <Button size="lg" variant="secondary" onClick={handleNext} className="rounded-full">
            <SkipForward className="w-5 h-5 mr-2" />
            Next
          </Button>

          <Button size="lg" variant="destructive" onClick={handleEnd} className="rounded-full">
            <X className="w-5 h-5 mr-2" />
            End
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => setShowReport(true)}
            className="rounded-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            <AlertTriangle className="w-5 h-5 mr-2" />
            Report
          </Button>
        </div>
      </div>

      <ReportModal isOpen={showReport} onClose={() => setShowReport(false)} onSubmit={handleReport} />
    </div>
  );
};

export default MtaaLoopChat;
