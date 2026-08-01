import { useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../supabaseClient.js';

export function useGuestbook() {
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;

    let channel;

    (async () => {
      try {
        const { data } = await supabase
          .from('replies')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(50);
        setReplies(data || []);
      } catch {
        setReplies([]);
      } finally {
        setLoading(false);
      }

      channel = supabase
        .channel('replies-changes')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'replies' },
          (payload) => {
            setReplies((prev) => {
              if (prev.some((r) => r.id === payload.new.id)) return prev;
              return [payload.new, ...prev];
            });
          }
        )
        .subscribe();
    })();

    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  const addReply = useCallback(async (name, message) => {
    if (!isSupabaseConfigured) {
      return { error: new Error('Buku tamu belum aktif — Supabase belum disetel.') };
    }
    const { error } = await supabase.from('replies').insert({ name, message });
    return { error };
  }, []);

  return { replies, loading, addReply, configured: isSupabaseConfigured };
}
