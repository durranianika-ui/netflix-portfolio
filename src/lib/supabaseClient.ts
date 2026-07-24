import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";

/**
 * Supabase is configured entirely through environment variables.
 * When either is absent the app runs in fallback mode — no errors, no
 * console noise, identical interfaces.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(url!, anonKey!, {
      auth: { persistSession: false },
      global: { headers: { "x-application-name": "anika-portfolio" } },
    })
  : null;

/** Base URL for Edge Functions, derived from the project URL. */
export const functionsBaseUrl = url ? `${url.replace(/\/$/, "")}/functions/v1` : null;

export const supabaseAnonKey = anonKey ?? null;
