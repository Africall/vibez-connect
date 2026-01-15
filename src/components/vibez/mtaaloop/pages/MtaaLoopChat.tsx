import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Video, VideoOff, Mic, MicOff, Phone, MoreVertical, Send, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import MtaaLoopHeader from '../MtaaLoopHeader';
import ChatSidebar from '../ChatSidebar';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Message {
  id: string;
  content: string;
  sender_id: string;
  created_at: string;
  is_mine: boolean;
}

interface ChatPartner {
  id: string;
  name: string;
  avatar_url: string | null;
  is_online: boolean;
}

const MtaaLoopChat = () => {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [chatPartner, setChatPartner] = useState<ChatPartner | null>(null);
  const [showVideoChat, setShowVideoChat] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (matchId && currentUserId) {
      fetchChatData();
      subscribeToMessages();
    } else {
      setLoading(false);
    }
  }, [matchId, currentUserId]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error('Please log in to access chat');
      navigate('/vibez/mtaaloop/login');
      return;
    }
    setCurrentUserId(user.id);
  };

  const fetchChatData = async () => {
    if (!matchId || !currentUserId) return;

    try {
      // Fetch match details
      const { data: match, error: matchError } = await supabase
        .from('matches')
        .select('*')
        .eq('match_id', matchId)
        .single();

      if (matchError) throw matchError;

      // Determine chat partner
      const partnerId = match.user_id_1 === currentUserId ? match.user_id_2 : match.user_id_1;

      // Fetch partner profile
      const { data: partner } = await supabase
        .from('mtaaloop_profiles')
        .select('id, name, avatar_url, is_online')
        .eq('user_id', partnerId)
        .single();

      if (partner) {
        setChatPartner(partner);
      }

      // Fetch messages
      const { data: messagesData } = await supabase
        .from('mtaaloop_messages')
        .select('*')
        .eq('match_id', matchId)
        .order('created_at', { ascending: true });

      if (messagesData) {
        setMessages(messagesData.map(msg => ({
          ...msg,
          is_mine: msg.sender_id === currentUserId
        })));
      }
    } catch (error) {
      console.error('Error fetching chat data:', error);
    } finally {
      setLoading(false);
    }
  };

  const subscribeToMessages = () => {
    if (!matchId) return;

    const channel = supabase
      .channel(`chat-${matchId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'mtaaloop_messages',
          filter: `match_id=eq.${matchId}`
        },
        (payload) => {
          const newMsg = payload.new as Message;
          setMessages(prev => [...prev, {
            ...newMsg,
            is_mine: newMsg.sender_id === currentUserId
          }]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !matchId || !currentUserId) return;

    try {
      const { error } = await supabase
        .from('mtaaloop_messages')
        .insert({
          match_id: matchId,
          sender_id: currentUserId,
          content: newMessage.trim()
        });

      if (error) throw error;
      setNewMessage('');
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-mtaaloop-coral" />
      </div>
    );
  }

  // If no matchId, show chat list
  if (!matchId) {
    return (
      <div className="min-h-screen bg-background">
        <MtaaLoopHeader showBackArrow={true} />
        <main className="pt-20 pb-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-foreground mb-6">Messages</h1>
            <ChatSidebar />
          </div>
        </main>
      </div>
    );
  }

  // Video chat view
  if (showVideoChat) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Video Chat Header */}
        <header className="bg-card/80 backdrop-blur-sm border-b border-border fixed w-full top-0 z-50 px-4 py-3">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal flex items-center justify-center text-white font-bold">
                {chatPartner?.name?.charAt(0) || '?'}
              </div>
              <div>
                <div className="font-semibold text-foreground">{chatPartner?.name || 'Neighbor'}</div>
                <div className="flex items-center gap-1 text-xs">
                  <div className="w-2 h-2 rounded-full bg-mtaaloop-online animate-pulse" />
                  <span className="text-mtaaloop-online">In call</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowVideoChat(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </header>

        {/* Video Area */}
        <main className="flex-1 pt-16 pb-24 flex items-center justify-center bg-black">
          <div className="relative w-full h-full max-w-4xl">
            {/* Remote Video (Full Screen) */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-mtaaloop-coral/20 to-mtaaloop-teal/20">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal flex items-center justify-center text-white text-4xl font-bold mb-4">
                  {chatPartner?.name?.charAt(0) || '?'}
                </div>
                <p className="text-white text-lg">Connecting video...</p>
                <p className="text-white/60 text-sm mt-2">Video chat feature coming soon</p>
              </div>
            </div>

            {/* Local Video (PIP) */}
            <div className="absolute bottom-4 right-4 w-32 h-24 md:w-40 md:h-30 bg-card rounded-xl border-2 border-border overflow-hidden shadow-lg">
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <Video className="w-8 h-8 text-muted-foreground" />
              </div>
            </div>
          </div>
        </main>

        {/* Video Controls */}
        <footer className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-sm border-t border-border p-4">
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full"
            >
              <Mic className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full"
            >
              <Video className="w-6 h-6" />
            </Button>
            <Button
              onClick={() => setShowVideoChat(false)}
              size="icon"
              className="w-14 h-14 rounded-full bg-destructive text-white hover:bg-destructive/90"
            >
              <Phone className="w-6 h-6 rotate-[135deg]" />
            </Button>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Chat Header */}
      <header className="bg-card border-b border-border fixed w-full top-0 z-50 px-4 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/vibez/mtaaloop/chat')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal flex items-center justify-center text-white font-bold">
              {chatPartner?.name?.charAt(0) || '?'}
            </div>
            <div>
              <div className="font-semibold text-foreground">{chatPartner?.name || 'Neighbor'}</div>
              <div className="flex items-center gap-1 text-xs">
                <div className={`w-2 h-2 rounded-full ${chatPartner?.is_online ? 'bg-mtaaloop-online' : 'bg-muted-foreground'}`} />
                <span className="text-muted-foreground">{chatPartner?.is_online ? 'Online' : 'Offline'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setShowVideoChat(true)}
              className="text-mtaaloop-coral hover:text-mtaaloop-coral/80"
            >
              <Video className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 pt-20 pb-24 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-4 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No messages yet. Say hello! 👋</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.is_mine ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                    message.is_mine
                      ? 'bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white rounded-br-md'
                      : 'bg-muted text-foreground rounded-bl-md'
                  }`}
                >
                  <p>{message.content}</p>
                  <p className={`text-xs mt-1 ${message.is_mine ? 'text-white/70' : 'text-muted-foreground'}`}>
                    {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Message Input */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
        <form onSubmit={sendMessage} className="max-w-4xl mx-auto flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button 
            type="submit"
            disabled={!newMessage.trim()}
            className="bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white"
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </footer>
    </div>
  );
};

export default MtaaLoopChat;
