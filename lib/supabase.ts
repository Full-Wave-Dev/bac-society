import { createClient } from '@supabase/supabase-js'

// Created per request so the build does not need Supabase env vars present.
export const supabaseAdmin = () =>
  createClient(
    (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim(),
    (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim(),
  )
