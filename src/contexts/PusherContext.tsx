// src/context/PusherContext.tsx
import Pusher from 'pusher-js';
import { createContext, useContext, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

const PusherContext = createContext<any>(null);

export function PusherProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const pusher = new Pusher(import.meta.env.VITE_PUSHER_KEY, {
      cluster: import.meta.env.VITE_PUSHER_CLUSTER,
    });

    const channel = pusher.subscribe('support-chat');
    channel.bind('new-message', (data: any) => {
      window.dispatchEvent(new CustomEvent('pusher-message', { detail: data }));
    });

    return () => pusher.disconnect();
  }, []);

  return <PusherContext.Provider value={null}>{children}</PusherContext.Provider>;
}