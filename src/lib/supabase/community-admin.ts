
import "server-only";

import { createClient } from "@supabase/supabase-js";

export function createCommunityAdminClient() {
  const supabaseUrl = process.env.COMMUNITY_SUPABASE_URL;
  const secretKey = process.env.COMMUNITY_SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error(
      "Community Supabase environment variables are not configured."
    );
  }

  return createClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
