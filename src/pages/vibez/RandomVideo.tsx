import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import useWebRTC from '@/hooks/useWebRTC';
import RandomMatcher from '@/components/vibez/mtaaloop/RandomMatcher';
import VideoChat from '@/components/vibez/mtaaloop/VideoChat';
import ChatSidebar from '@/components/vibez/mtaaloop/ChatSidebar';
import ReportModal from '@/components/vibez/mtaaloop/ReportModal';
import { submitReport } from '@/lib/matchReporting';
import { supabase } from '@/integrations/supabase/client';
import { MessageSquare, X, Phone, Mic, MicOff, Video, VideoOff, SkipForward, AlertTriangle } from 'lucide-react';

interface MatchedUser {
  name: string;
  age: number;
  interests: string[];
  estate: string;
}

const RandomVideoPage: React.FC = () => {
  const { user } = useAuth();
  const { localStream, remoteStream, startCall, hangup, initLocalStream } = useWebRTC(user?.id ?? null);

  // State Management (from documentation)
  const [isMatching, setIsMatching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes in seconds
  const [matchedUser, setMatchedUser] = useState<MatchedUser | null>(null);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoStream, setDemoStream] = useState<MediaStream | null>(null);

  const matcherRef = useRef<any | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Format time to MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Initialize local stream when component mounts (skip matching)
  useEffect(() => {
    const initializeStream = async () => {
      try {
        await initLocalStream();
      } catch (e) {
        console.error('Failed to initialize local stream:', e);
      }
    };

    initializeStream();
  }, [initLocalStream]);

  // Timer effect: countdown when matched
  useEffect(() => {
    if (!isMatching && currentMatchId) {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Auto-end call when timer expires
            handleEnd();
            return 600; // Reset for next match
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      };
    }
  }, [isMatching, currentMatchId]);

  // Handle matched callback from RandomMatcher
  const handleMatched = useCallback(
    async (matchId: string) => {
      setIsMatching(false);
      setCurrentMatchId(matchId);
      setTimeRemaining(600); // Reset timer for new match
      setShowChat(false); // Reset chat visibility

      // Mock matched user data (in production, fetch from DB)
      setMatchedUser({
        name: 'Alex',
        age: 28,
        interests: ['Sports', 'Music', 'Travel'],
        estate: 'Westlands',
      });

      try {
        await initLocalStream();
        await startCall(matchId);
      } catch (e) {
        console.error('startCall error', e);
      }
    },
    [startCall, initLocalStream]
  );

  // Toggle mute
  const toggleMute = useCallback(() => {
    const stream = isDemoMode ? demoStream : localStream;
    if (!stream) return;
    const audioTracks = stream.getAudioTracks();
    audioTracks.forEach((t) => (t.enabled = !t.enabled));
    setIsMuted((s) => !s);
  }, [localStream, demoStream, isDemoMode]);

  // Toggle video
  const toggleVideo = useCallback(() => {
    const stream = isDemoMode ? demoStream : localStream;
    if (!stream) return;
    const videoTracks = stream.getVideoTracks();
    videoTracks.forEach((t) => (t.enabled = !t.enabled));
    setIsVideoOff((s) => !s);
  }, [localStream, demoStream, isDemoMode]);

  // Skip to next match
  const handleNext = useCallback(async () => {
    try {
      hangup();
    } catch (e) {
      console.warn('hangup failed', e);
    }
    setCurrentMatchId(null);
    setMatchedUser(null);
    setIsMatching(true);
    setTimeRemaining(600);
    try {
      matcherRef.current?.startSearch();
    } catch (e) {
      console.error('failed to start next search', e);
    }
  }, [hangup]);

  // End call
  const handleEnd = useCallback(async () => {
    try {
      hangup();
    } catch (e) {
      console.warn('hangup failed', e);
    }
    setCurrentMatchId(null);
    setMatchedUser(null);
    setIsMatching(true);
    setTimeRemaining(600);
    try {
      matcherRef.current?.stopSearch();
    } catch (e) {
      console.warn('stop search failed', e);
    }
  }, [hangup]);

  // Handle report submission
  const handleReportSubmit = async (reason: string, details: string) => {
    if (!user || !matchedUser) return;

    try {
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

      // End call after reporting
      await handleEnd();
    } catch (e) {
      console.error('report submit error', e);
    }
  };

  // Start demo mode
  const startDemo = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setDemoStream(stream);
      setIsDemoMode(true);
      setIsMatching(false);
    } catch (e) {
      console.error('Failed to start demo:', e);
    }
  }, []);

  // Exit demo mode
  const exitDemo = useCallback(() => {
    if (demoStream) {
      demoStream.getTracks().forEach(track => track.stop());
      setDemoStream(null);
    }
    setIsDemoMode(false);
    setIsMatching(true);
    setIsMuted(false);
    setIsVideoOff(false);
  }, [demoStream]);

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col ${showChat ? 'lg:w-2/3' : 'w-full'} max-h-screen`}>
        {/* Header */}
        <div className="bg-card border-b border-border px-3 py-2 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-bold">Vibez Random Chat</h1>
            {!isMatching && currentMatchId && (
              <div className="text-lg font-bold text-mtaaloop-coral">{formatTime(timeRemaining)}</div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isMatching ? (
              <p className="text-xs text-muted-foreground">Finding neighbor...</p>
            ) : isDemoMode ? (
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">Demo Mode</p>
                <button
                  onClick={exitDemo}
                  className="px-3 py-1 bg-muted hover:bg-muted/80 rounded text-xs font-medium"
                >
                  Exit Demo
                </button>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                {matchedUser?.name}, {matchedUser?.age}
              </p>
            )}
          </div>
        </div>

        {/* Matching Animation */}
        {isMatching ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-purple-600/10 to-pink-600/10">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-mtaaloop-coral animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-3 h-3 rounded-full bg-mtaaloop-coral animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-3 h-3 rounded-full bg-mtaaloop-coral animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <h2 className="text-2xl font-semibold mb-2">Finding a neighbor...</h2>
            <p className="text-muted-foreground mb-8">Please wait while we connect you with someone nearby</p>

            <div className="w-full max-w-xs">
              <RandomMatcher ref={matcherRef} onMatched={handleMatched} />
            </div>

            <div className="mt-4">
              <button
                onClick={startDemo}
                className="px-6 py-3 bg-mtaaloop-coral hover:bg-mtaaloop-coral/80 text-white rounded-lg font-medium"
              >
                Try Demo Mode
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Video Call Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <VideoChat
                localStream={isDemoMode ? demoStream : localStream}
                remoteStream={remoteStream}
                isVideoOff={isVideoOff}
                isMuted={isMuted}
                onEnd={handleEnd}
                onReport={() => setShowReport(true)}
              />
            </div>

            {/* Control Bar */}
            <div className="bg-card border-t border-border px-3 py-2 flex items-center justify-center gap-2 flex-wrap flex-shrink-0">
              <button
                onClick={toggleMute}
                className={`p-2 rounded-full transition-colors ${
                  isMuted ? 'bg-destructive text-white' : 'bg-muted hover:bg-muted/80'
                }`}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <button
                onClick={toggleVideo}
                className={`p-2 rounded-full transition-colors ${
                  isVideoOff ? 'bg-destructive text-white' : 'bg-muted hover:bg-muted/80'
                }`}
                title={isVideoOff ? 'Turn Camera On' : 'Turn Camera Off'}
              >
                {isVideoOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setShowChat(!showChat)}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                title="Toggle Chat"
              >
                <MessageSquare className="w-4 h-4" />
              </button>

              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                title="Next"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowReport(true)}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                title="Report"
              >
                <AlertTriangle className="w-4 h-4" />
              </button>

              <button
                onClick={handleEnd}
                className="p-2 rounded-full bg-destructive text-white hover:bg-destructive/90 transition-colors"
                title="End Call"
              >
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Chat Sidebar */}
      {showChat && !isMatching && (
        <div className="w-full lg:w-1/3 border-l border-border flex flex-col">
          <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
            <h2 className="font-semibold">Chat</h2>
            <button onClick={() => setShowChat(false)} className="p-1 hover:bg-muted rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
          <ChatSidebar />
        </div>
      )}

      {/* Report Modal */}
      <ReportModal
        isOpen={showReport}
        onClose={() => setShowReport(false)}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
};

export default RandomVideoPage;
