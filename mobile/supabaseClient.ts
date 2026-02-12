import { createClient } from '@supabase/supabase-js';

// Prefer Expo public env vars; fall back to provided constants if not set
const SUPABASE_URL = (process.env.EXPO_PUBLIC_SUPABASE_URL as string) || 'https://pkfzqvzwqrkctrkayidr.supabase.co';
const SUPABASE_ANON_KEY = (process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string) || 'sb_publishable_yQYZdrXojzDa_OeEvKRVDw_L5FVho2S';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
