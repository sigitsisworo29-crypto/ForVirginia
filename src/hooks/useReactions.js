import { useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../supabaseClient.js';

const STORAGE_KEY = 'vira-letter-reacted';
const LOCAL_COUNT_KEY = 'vira-letter-reaction-count-local';

export function useReactions() {
  const [count, setCount] = useState(() => {
    if (isSupabaseConfigured) return null;
    try {
      const saved = window.localStorage.getItem(LOCAL_COUNT_KEY);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });
  const [hasReacted, setHasReacted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHasReacted(window.localStorage.getItem(STORAGE_KEY) === '1');
    }

    if (!isSupabaseConfigured) return undefined;

    let channel;

    (async () => {
      try {
        const { data } = await supabase.from('reactions').select('count').eq('id', 1).single();
        if (data) setCount(data.count);
      } catch {
        /* Supabase table might not exist yet — fail quietly */
      }

      channel = supabase
        .channel('reactions-changes')
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'reactions' },
          (payload) => setCount(payload.new.count)
        )
        .subscribe();
    })();

    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  const react = useCallback(async () => {
    if (hasReacted) return;
    setHasReacted(true);
    window.localStorage.setItem(STORAGE_KEY, '1');

    if (!isSupabaseConfigured) {
      setCount((c) => {
        const next = (c ?? 0) + 1;
        try {
          window.localStorage.setItem(LOCAL_COUNT_KEY, String(next));
        } catch {
          /* ignore */
        }
        return next;
      });
      return;
    }

    try {
      const { data, error } = await supabase.rpc('increment_reaction');
      if (!error && typeof data === 'number') setCount(data);
    } catch {
      /* ignore network errors */
    }
  }, [hasReacted]);

  return { count, hasReacted, react };
}
