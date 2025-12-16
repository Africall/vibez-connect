import React, { useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

interface RandomMatcherProps {
  onMatched?: (matchId: string) => void;
}

const RandomMatcher = forwardRef(function RandomMatcher({ onMatched }: RandomMatcherProps, ref: any) {
  const { user, loading } = useAuth();
  const [status, setStatus] = useState<'idle' | 'searching' | 'matched'>('idle');
  const channelRef = useRef<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const startSearch = async () => {
    console.log('RandomMatcher: Starting search...');
    setErrorMsg(null);
    if (loading) {
      console.log('RandomMatcher: Auth still loading, skipping search');
      setErrorMsg('Auth still initializing — please wait a moment and try again.');
      return;
    }

    if (!user) {
      console.log('RandomMatcher: User not authenticated, cannot start search');
      setErrorMsg('Please sign in to use random matching.');
      return;
    }

    // Use authenticated user ID only, or test user from URL
    const urlParams = new URLSearchParams(window.location.search);
    const testUserId = urlParams.get('testUser');
    const currentUserId = testUserId || user.id;
    console.log('RandomMatcher: Using userId:', currentUserId, testUserId ? '(from URL param)' : '');

    setStatus('searching');

    try {
      // For random cross-estate matching, always use global (null estate filter)
      const estateId = null;
      const body = { userId: currentUserId, estateId, preferences: {} };
      console.log('RandomMatcher: Invoking matchmaker with body:', body);
      const res = await supabase.functions.invoke('matchmaker', { body: JSON.stringify(body) });
      console.log('RandomMatcher: Matchmaker response:', res);

      if (res.error) {
        console.error('RandomMatcher: Matchmaker error:', res.error);
        setErrorMsg(res.error.message || 'Matchmaker service error');
        setStatus('idle');
        return;
      }

      const data = res.data;
      console.log('RandomMatcher: Matchmaker data response:', data);

      if (data.matchId) {
        console.log('RandomMatcher: Immediate match found, matchId:', data.matchId);

        // Show browser notification only on desktop (mobile browsers have different notification APIs)
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        if (!isMobile && 'Notification' in window) {
          if (Notification.permission === 'default') {
            Notification.requestPermission().then((permission) => {
              if (permission === 'granted') {
                new Notification('Neighbor Match Found! 🎉', {
                  body: 'A neighbor is ready to connect! Click to start your video chat.',
                  icon: '/favicon.ico',
                  requireInteraction: true
                });
              }
            });
          } else if (Notification.permission === 'granted') {
            new Notification('Neighbor Match Found! 🎉', {
              body: 'A neighbor is ready to connect! Click to start your video chat.',
              icon: '/favicon.ico',
              requireInteraction: true
            });
          }
        }

        setStatus('matched');
        onMatched?.(data.matchId);
        return;
      }

      if (data.status === 'waiting' && data.record?.match_id) {
        const matchId = data.record.match_id;
        console.log('RandomMatcher: Waiting for match, matchId:', matchId);

        // Poll for match status instead of realtime subscription (more reliable)
        const performPoll = async () => {
          try {
            const { data: records, error } = await supabase
              .from('matches')
              .select('*')
              .eq('match_id', matchId);

            if (error) {
              console.error('Polling error:', error);
              return false;
            }

            console.log('Polling records for', matchId, ':', records);
            // Check if any record for this match became active
            const activeRecord = records.find(r => r.status === 'active');
            if (activeRecord) {
              console.log('RandomMatcher: Match activated via polling, matchId:', matchId);

              // Show browser notification only on desktop (mobile browsers have different notification APIs)
              const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

              if (!isMobile && 'Notification' in window) {
                if (Notification.permission === 'default') {
                  Notification.requestPermission().then((permission) => {
                    if (permission === 'granted') {
                      new Notification('Neighbor Match Found! 🎉', {
                        body: 'A neighbor is ready to connect! Click to start your video chat.',
                        icon: '/favicon.ico',
                        requireInteraction: true
                      });
                      window.focus();
                    }
                  });
                } else if (Notification.permission === 'granted') {
                  new Notification('Neighbor Match Found! 🎉', {
                    body: 'A neighbor is ready to connect! Click to start your video chat.',
                    icon: '/favicon.ico',
                    requireInteraction: true
                  });
                  window.focus();
                }
              }

              setStatus('matched');
              onMatched?.(matchId);
              return true; // Found match
            }
            return false;
          } catch (err) {
            console.error('Polling failed:', err);
            return false;
          }
        };

        // Initial poll (in case match was already activated)
        const foundImmediate = await performPoll();
        if (foundImmediate) return;

        // Start polling if still waiting
        const pollInterval = setInterval(async () => {
          const found = await performPoll();
          if (found) clearInterval(pollInterval);
        }, 200); // Poll every 200ms for faster detection

        // Stop polling when component unmounts or status changes
        channelRef.current = {
          isPolling: true,
          clearPolling: () => {
            clearInterval(pollInterval);
            channelRef.current = null;
          }
        };
      }
    } catch (e) {
      console.error('RandomMatcher: Matchmaker error', e);
      setErrorMsg(String(e));
      setStatus('idle');
    }
  };

  const stopSearch = () => {
    setStatus('idle');
    if (channelRef.current) {
      if (channelRef.current.clearPolling) {
        // Stop polling
        channelRef.current.clearPolling();
      } else {
        try {
          // Remove realtime channel
          supabase.removeChannel(channelRef.current);
        } catch (e) {
          // ignore
        }
      }
      channelRef.current = null;
    }
  };

  useImperativeHandle(ref, () => ({
    startSearch,
    stopSearch,
    getStatus: () => status,
  }));

  return (
    <div className="space-y-2">
      <div className="text-sm">Status: {status}</div>
      {errorMsg && <div className="text-sm text-destructive">Error: {errorMsg}</div>}
      {status === 'idle' && (
        <button className="btn" onClick={startSearch}>
          Find a neighbor
        </button>
      )}
      {status === 'searching' && (
        <button className="btn" onClick={stopSearch}>
          Stop searching
        </button>
      )}
    </div>
  );
});

export default RandomMatcher;
