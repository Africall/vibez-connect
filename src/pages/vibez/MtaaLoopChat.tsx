import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mic, MicOff, Video, VideoOff, MessageSquare, SkipForward, X, AlertTriangle, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import VideoChat from '../../components/vibez/mtaaloop/VideoChat';
import ChatSidebar from '../../components/vibez/mtaaloop/ChatSidebar';
import ReportModal from '../../components/vibez/mtaaloop/ReportModal';
import { useToast } from '@/hooks/use-toast';

const MtaaLoopChat = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isMatching, setIsMatching] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes in seconds
  const [matchedUser, setMatchedUser] = useState<any>(null);

  useEffect(() => {
    // Simulate matching process
    const matchTimeout = setTimeout(() => {
      setIsMatching(false);
      setMatchedUser({
        name: "John",
        age: 28,
        interests: ["Sports", "Music"],
        estate: "Tsavo Apartments"
      });
      toast({
        title: "Match found!",
        description: "Say hi to your neighbor 👋"
      });
    }, 3000);

    return () => clearTimeout(matchTimeout);
  }, []);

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
    toast({
      title: "Finding another neighbor...",
      description: "Next match coming soon"
    });
    setIsMatching(true);
    setTimeRemaining(600);
    // Simulate next match
    setTimeout(() => {
      setIsMatching(false);
      setMatchedUser({
        name: "Sarah",
        age: 25,
        interests: ["Fitness", "Tech"],
        estate: "Tsavo Apartments"
      });
    }, 2000);
  };

  const handleEnd = () => {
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

  if (isMatching) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal rounded-full animate-pulse mx-auto mb-6"></div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Finding a neighbor...</h2>
          <p className="text-muted-foreground text-lg">Looking for someone nearby who matches your preferences</p>
          <Button
            variant="ghost"
            className="mt-6"
            onClick={() => navigate('/vibez/mtaaloop/dashboard')}
          >
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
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
              isVideoOff={isVideoOff}
              isMuted={isMuted}
            />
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
