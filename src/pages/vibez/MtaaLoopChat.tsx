import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mic, MicOff, Video, VideoOff, MessageSquare, SkipForward, X, AlertTriangle, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import VideoChat from '../../components/vibez/mtaaloop/VideoChat';
import ChatSidebar from '../../components/vibez/mtaaloop/ChatSidebar';
import ReportModal from '../../components/vibez/mtaaloop/ReportModal';
import RandomMatcher from '../../components/vibez/mtaaloop/RandomMatcher';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { useWebRTC } from '@/hooks/useWebRTC';
import { supabase } from '@/integrations/supabase/client';

const MtaaLoopChat = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [isMatching, setIsMatching] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes in seconds
  const [matchedUser, setMatchedUser] = useState<any>(null);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const matcherRef = useRef<any>(null);

  const { localStream, remoteStream, startCall, answerCall, hangup, initLocalStream } = useWebRTC(user?.id || null);

  useEffect(() => {
    console.log('MtaaLoopChat: Component mounted, user:', user?.id);
    // Initialize local stream when component mounts
    if (user) {
      console.log('MtaaLoopChat: Initializing local stream for user:', user.id);
      initLocalStream().catch(err => {
        console.error('Failed to initialize local stream:', err);
        toast({
          title: "Camera access denied",
          description: "Please allow camera access to use video chat",
          variant: "destructive"
        });
      });
    } else {
      console.log('MtaaLoopChat: No user found, skipping stream initialization');
    }

    return () => {
      hangup();
    };
  }, [user?.id]);

  // Handle mute toggle - control audio track
  useEffect(() => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !isMuted;
      }
    }
  }, [isMuted, localStream]);

  const handleMatched = async (matchId: string) => {
    setCurrentMatchId(matchId);
    setIsMatching(false);

    try {
      // Fetch match details to determine role
      const { data: matchRecords, error } = await supabase
        .from('matches')
        .select('*')
        .eq('match_id', matchId);
      if (error) {
        console.error('Failed to fetch match:', error);
        setIsMatching(true); // reset to allow retry
        return;
      }
      console.log('Match records for matchId', matchId, ':', matchRecords);
      console.log('Current user ID:', user?.id);

      const myRecord = matchRecords.find(r => r.initiator_user_id === user?.id);
      console.log('My match record:', myRecord);

      if (!myRecord) {
        console.error('No match record for user');
        setIsMatching(true);
        return;
      }
      const isInitiator = myRecord.metadata?.role === 'initiator';

      if (isInitiator) {
        await startCall(matchId);
      } else {
        await answerCall(matchId);
      }

      // Fetch matched user profile
      const peerUserId = myRecord.peer_user_id;
      console.log('Peer user ID:', peerUserId);

      // Safety check: don't match with self
      if (peerUserId === user?.id) {
        console.error('Self match detected - this should not happen with different accounts!');
        console.error('Current user:', user?.id, 'Peer user:', peerUserId);
        handleNext();
        return;
      }

      const { data: peerProfile, error: profileError } = await supabase
        .from('mtaaloop_profiles')
        .select('*')
        .eq('user_id', peerUserId)
        .single();

      console.log('Peer profile query result:', { data: peerProfile, error: profileError });

      if (profileError) {
        console.error('Failed to fetch peer profile:', profileError);
        setMatchedUser({
          name: "Neighbor",
          age: null,
          interests: [],
          estate: "Unknown Estate"
        });
        // Reset to allow retry
        setIsMatching(true);
        return;
      }

      console.log('Peer profile found:', peerProfile);
      setMatchedUser({
        name: peerProfile.full_name || "Neighbor",
        age: peerProfile.age || null,
        interests: [],
        estate: "Unknown Estate"
      });

      toast({
        title: "Match found!",
        description: "Say hi to your neighbor 👋"
      });
    } catch (err) {
      console.error('Failed to start call:', err);
      setIsMatching(true); // allow retry
      toast({
        title: "Connection failed",
        description: "Could not establish connection. Please try again.",
        variant: "destructive"
      });
    }
  };

  useEffect(() => {
    // Auto-start matching when component mounts
    if (matcherRef.current && isMatching) {
      matcherRef.current.startSearch();
    }
  }, [isMatching]);

  useEffect(() => {
    if (!isMatching && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isMatching, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    // Disconnect from current call
    hangup();
    
    toast({
      title: "Finding another neighbor...",
      description: "Looking for your next match"
    });
    
    // Reset state and start new search
    setMatchedUser(null);
    setCurrentMatchId(null);
    setIsMatching(true);
    setTimeRemaining(600);
    
    // RandomMatcher will automatically start searching again via useEffect
  };

  const handleEnd = () => {
    // Clean up connections before leaving
    hangup();
    if (matcherRef.current) {
      matcherRef.current.stopSearch();
    }
    navigate('/vibez/mtaaloop/dashboard');
  };

  const handleReport = (reason: string, details: string) => {
    console.log('Report submitted:', reason, details);
    toast({
      title: "Report submitted",
      description: "Thank you for keeping our community safe."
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
            <div className="w-24 h-24 bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal rounded-full animate-pulse mx-auto mb-6"></div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Finding a neighbor...</h2>
            <p className="text-muted-foreground text-lg">Looking for someone nearby who matches your preferences</p>

            {/* Temporarily visible RandomMatcher for debugging */}
            <div className="mt-4 p-4 bg-card rounded-lg border">
              <h3 className="text-sm font-semibold mb-2">Debug: Matching Status</h3>
              <RandomMatcher ref={matcherRef} onMatched={handleMatched} />
            </div>

            <Button
              variant="ghost"
              className="mt-6"
              onClick={() => {
                if (matcherRef.current) {
                  matcherRef.current.stopSearch();
                }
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
                {matchedUser.name}, {matchedUser.age} • {matchedUser.interests.join(", ")}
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
          {/* Main Video */}
          <div className="lg:col-span-2">
            <VideoChat
              localStream={localStream}
              remoteStream={remoteStream}
              isLocalVideoOff={isVideoOff}
              matchedUser={matchedUser}
            />
            {/* Debug info */}
            <div className="mt-2 text-xs text-muted-foreground text-center">
              Remote stream: {remoteStream ? 'Connected' : 'Not connected'}
            </div>
          </div>

          {/* Chat Sidebar */}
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
            variant={isMuted ? "destructive" : "secondary"}
            onClick={() => setIsMuted(!isMuted)}
            className="rounded-full"
          >
            {isMuted ? <MicOff className="w-5 h-5 mr-2" /> : <Mic className="w-5 h-5 mr-2" />}
            {isMuted ? 'Unmute' : 'Mute'}
          </Button>

          <Button
            size="lg"
            variant={isVideoOff ? "destructive" : "secondary"}
            onClick={() => setIsVideoOff(!isVideoOff)}
            className="rounded-full"
          >
            {isVideoOff ? <VideoOff className="w-5 h-5 mr-2" /> : <Video className="w-5 h-5 mr-2" />}
            {isVideoOff ? 'Turn On' : 'Turn Off'}
          </Button>

          <Button
            size="lg"
            variant="secondary"
            onClick={() => setShowChat(!showChat)}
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

          <Button
            size="lg"
            variant="secondary"
            onClick={handleNext}
            className="rounded-full"
          >
            <SkipForward className="w-5 h-5 mr-2" />
            Next
          </Button>

          <Button
            size="lg"
            variant="destructive"
            onClick={handleEnd}
            className="rounded-full"
          >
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

      {/* Report Modal */}
      <ReportModal 
        isOpen={showReport}
        onClose={() => setShowReport(false)}
        onSubmit={handleReport}
      />
    </div>
  );
};

export default MtaaLoopChat;
