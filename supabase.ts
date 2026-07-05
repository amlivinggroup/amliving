import { createClient } from "@supabase/supabase-js";

/**
 * Browser-safe client (anon key). Used for any client-side reads that
 * don't need elevated privileges (e.g. public property search, if you
 * choose to query Supabase directly instead of via Prisma/Next API routes).
 */
export const supabaseBrowser = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/**
 * Server-only client (service role key). NEVER import this in a
 * client component. Used inside API routes / server actions for
 * privileged writes (lead creation, admin operations, file uploads).
 */
export function supabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}
