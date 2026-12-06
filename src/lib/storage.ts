import "server-only";
import { createClient } from "@supabase/supabase-js";
export function storageConfigured() {
  return Boolean(
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    process.env.RATE_LIMIT_SECRET?.length &&
    process.env.RATE_LIMIT_SECRET.length >= 32,
  );
}
export function getStorage() {
  if (!storageConfigured()) throw new Error("Storage is not configured");
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
