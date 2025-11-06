import Pusher from 'pusher-js';
import { createContext, useContext, useEffect } from 'react';

const PusherContext = createContext<any>(null);

export function PusherProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const pusherKey = import.meta.env.VITE_PUSHER_KEY;
    const pusherCluster = import.meta.env.VITE_PUSHER_CLUSTER;

    if (!pusherKey || !pusherCluster) {
      console.warn('Pusher credentials not configured. Real-time features will be disabled.');
      return;
    }

    try {
      const pusher = new Pusher(pusherKey, {
        cluster: pusherCluster,
      });

      const channel = pusher.subscribe('support-chat');
      channel.bind('new-message', (data: any) => {
        window.dispatchEvent(new CustomEvent('pusher-message', { detail: data }));
      });

      return () => pusher.disconnect();
    } catch (error) {
      console.error('Failed to initialize Pusher:', error);
    }
  }, []);

  return <PusherContext.Provider value={null}>{children}</PusherContext.Provider>;
}