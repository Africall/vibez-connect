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
    setErrorMsg(null);
    if (loading) {
      setErrorMsg('Auth still initializing — please wait a moment and try again.');
      return;
    }

    // Allow anonymous matching with unique guest ID if not logged in
    const currentUserId = user?.id || crypto.randomUUID();

    setStatus('searching');

    try {
      // For random cross-estate matching, always use global (null estate filter)
      const estateId = null;
      const body = { userId: currentUserId, estateId, preferences: {} };
      const res = await supabase.functions.invoke('matchmaker', { body: JSON.stringify(body) });

      if (!res || !('status' in res)) {
        // unexpected response shape
        throw new Error('Matchmaker invocation failed: unexpected response');
      }

      if ((res as any).status < 200 || (res as any).status >= 300) {
        let errText = 'Matchmaker service error';
        try {
          const errJson = await (res as any).json?.();
          errText = errJson?.error || JSON.stringify(errJson);
        } catch (e) {
          // ignore
        }
        setErrorMsg(String(errText));
        setStatus('idle');
        return;
      }

      const data = await (res as any).json?.();

      if (data.matchId) {
        setStatus('matched');
        onMatched?.(data.matchId);
        return;
      }

      if (data.status === 'waiting' && data.record?.id) {
        const recordId = data.record.id;
        // subscribe to DB updates for this match row
        const chan = supabase
          .channel(`match-watch:${recordId}`)
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'matches', filter: `id=eq.${recordId}` },
            (payload: any) => {
              const newRow = payload.record;
              if (newRow?.status === 'active' && newRow?.match_id) {
                setStatus('matched');
                onMatched?.(newRow.match_id);
              }
            }
          )
          .subscribe();

        channelRef.current = chan;
      }
    } catch (e) {
      console.error('Matchmaker error', e);
      setErrorMsg(String(e));
      setStatus('idle');
    }
  };

  const stopSearch = () => {
    setStatus('idle');
    if (channelRef.current) {
      try {
        supabase.removeChannel(channelRef.current);
      } catch (e) {
        // ignore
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
