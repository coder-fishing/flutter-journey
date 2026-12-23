import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const authConfigured = Boolean(url && key);

let client: SupabaseClient | undefined;

export function getSupabaseBrowserClient() {
  if (!url || !key) throw new Error('Supabase Auth is not configured.');
  return client ??= createClient(url, key, {
    auth: { flowType: 'pkce' },
  });
}
