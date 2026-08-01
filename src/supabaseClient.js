import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  // eslint-disable-next-line no-console
  console.warn(
    'Supabase env vars belum di-set. Salin .env.example jadi .env dan isi VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY untuk mengaktifkan buku tamu & reaksi.'
  );
}

// Only construct the client when both env vars are present — createClient()
// throws on an invalid/empty URL, which previously crashed the whole app
// at import time when Supabase wasn't configured yet.
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
