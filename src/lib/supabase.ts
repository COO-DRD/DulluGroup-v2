import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Graceful fallback: app still loads without creds, data just won't load
const isMissingCreds = !supabaseUrl || !supabaseAnonKey ||
  supabaseAnonKey === 'your_supabase_anon_key_here';

export const supabase = isMissingCreds
  ? null
  : createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseReady = !isMissingCreds;
