import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// WARNING: never import this file into client components. The secret key is
// server-only and bypasses Row Level Security.

let client: SupabaseClient | undefined;

function getClient(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !secretKey) {
    throw new Error('Missing Supabase server environment variables.');
  }

  client = createClient(url, secretKey);
  return client;
}

// Connects on first use, so the site still builds and shows the built-in menu
// when the database settings are missing.
export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, property) {
    const current = getClient();
    const value = Reflect.get(current, property);
    return typeof value === 'function' ? value.bind(current) : value;
  },
});
