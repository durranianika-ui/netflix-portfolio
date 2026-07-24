import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import type { TableName } from "@/lib/database.types";

export interface RepositoryResult<T> {
  data: T;
  usingFallback: boolean;
  error: string | null;
}

/**
 * Generic repository.
 *
 * Every Supabase read in the app goes through here. The contract is that it
 * NEVER throws and NEVER returns empty: if Supabase is unconfigured,
 * unreachable, errors, or returns zero published rows, the bundled fallback
 * is returned instead with `usingFallback: true`.
 *
 * @param table    Supabase table to read.
 * @param fallback Bundled data, already in domain shape.
 * @param map      Maps a database row to the domain shape.
 */
export async function fetchCollection<Row, T>(
  table: TableName,
  fallback: T[],
  map: (row: Row) => T,
): Promise<RepositoryResult<T[]>> {
  if (!isSupabaseConfigured || !supabase) {
    return { data: fallback, usingFallback: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });

    if (error) {
      return { data: fallback, usingFallback: true, error: error.message };
    }
    if (!data || data.length === 0) {
      return { data: fallback, usingFallback: true, error: null };
    }

    return {
      data: (data as unknown as Row[]).map(map),
      usingFallback: false,
      error: null,
    };
  } catch (err) {
    return {
      data: fallback,
      usingFallback: true,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}

/** Single-row variant, for tables that hold exactly one published record. */
export async function fetchSingle<Row, T>(
  table: TableName,
  fallback: T,
  map: (row: Row) => T,
): Promise<RepositoryResult<T>> {
  const result = await fetchCollection<Row, T>(table, [fallback], map);
  return {
    data: result.data[0] ?? fallback,
    usingFallback: result.usingFallback,
    error: result.error,
  };
}
