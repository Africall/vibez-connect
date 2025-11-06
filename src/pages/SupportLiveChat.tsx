// src/pages/SupportLiveChat.tsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Send, Loader2, Check, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Pusher from 'pusher-js';

type Msg = {
  id: string;
  user_id: string;
  user_role: 'customer' | 'vendor' | 'admin';
  message: string;
  seen_by: string[];
  created_at: string;
};

export default function SupportLiveChat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<'customer' | 'vendor' | 'admin'>('customer');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getUser().then(res => setUser(res.data.user));
  }, []);

  const userId = user?.id || 'anon';

  // Get role from user_roles table
  useEffect(() => {
    if (!userId) return;
    supabase.rpc('has_role', { uid: userId, r: 'admin' }).then(({ data }) => {
      if (data) setRole('admin');
      else supabase.rpc('has_role', { uid: userId, r: 'vendor' }).then(({ data }) => {
        setRole(data ? 'vendor' : 'customer');
      });
    });
  }, [userId]);

  // Load messages
  useEffect(() => {
    supabase.from('support_messages')
      .select('*')
      .order('created_at')
      .then(r => setMessages(r.data || []));
  }, []);

  // Pusher
  useEffect(() => {
    const pusher = new Pusher(import.meta.env.VITE_PUSHER_KEY, {
      cluster: 'eu',
    });
    const channel = pusher.subscribe('support-chat');
    channel.bind('new-message', (data: Msg) => {
      setMessages(m => [...m, data]);
      if (data.user_id !== userId) markSeen(data.id);
    });

    return () => pusher.disconnect();
  }, [userId]);

  // Auto-scroll
  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

  // Mark seen
  const markSeen = async (msgId: string) => {
    await supabase.from('support_messages')
      .update({ seen_by: supabase.sql`array_append(seen_by, ${userId})` })
      .eq('id', msgId);
  };

  // Send
  const send = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    setIsTyping(true);

    // Optimistic
    const temp: Msg = {
      id: 'temp-' + Date.now(),
      user_id: userId,
      user_role: role,
      message: text,
      seen_by: [],
      created_at: new Date().toISOString(),
    };
    setMessages(m => [...m, temp]);

    // Save to DB
    const { data } = await supabase
      .from('support_messages')
      .insert({ user_id: userId, user_role: role, message: text })
      .select()
      .single();

    // Trigger Pusher via Edge Function
    await fetch(`https://your-project.supabase.co/functions/v1/pusher-trigger`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}` },
      body: JSON.stringify({ message: data }),
    });

    setIsTyping(false);
  };

  const isSeen = (m: Msg) => m.user_id === userId && m.seen_by.length > 0;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl h-[700px] flex flex-col overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <h2 className="text-2xl font-bold">Live Support</h2>
          <p className="text-sm opacity-90 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Online — reply in seconds
          </p>
          {role === 'admin' && <span className="badge badge-warning mt-2">ADMIN MODE</span>}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(m => (
            <div key={m.id} className={`flex ${m.user_id === userId ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs px-5 py-3 rounded-3xl shadow-md ${
                m.user_id === userId 
                  ? 'bg-blue-600 text-white' 
                  : m.user_role === 'admin' 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-gray-100'
              }`}>
                <p className="text-sm font-medium">{m.message}</p>
                <div className="text-xs opacity-70 mt-1 flex items-center gap-1">
                  {new Date(m.created_at).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
                  {isSeen(m) && (
                    m.seen_by.length > 1 ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                  )}
                </div>
              </div>
            </div>
          ))}
          {isTyping && <div className="text-gray-400 italic">typing...</div>}
          <div ref={endRef} />
        </div>

        <div className="p-4 border-t bg-gray-50">
          <div className="flex gap-3">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send())}
              className="flex-1"
            />
            <Button onClick={send} disabled={!input.trim() || isTyping}>
              {isTyping ? <Loader2 className="animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Press Enter to send • Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}