import { useEffect, useState } from "react";
import type { RepositoryResult } from "@/services/repository";
import type { QueryState } from "@/types";

/**
 * Runs a service call and exposes loading/error/fallback state.
 * `initial` is the bundled data, so the UI is never blank — not even on the
 * first frame — which is what keeps the fallback path invisible to visitors.
 */
export function useContent<T>(
  loader: () => Promise<RepositoryResult<T>>,
  initial: T,
): QueryState<T> {
  const [state, setState] = useState<QueryState<T>>({
    data: initial,
    loading: true,
    error: null,
    usingFallback: true,
  });

  useEffect(() => {
    let active = true;

    loader()
      .then((res) => {
        if (!active) return;
        setState({
          data: res.data,
          loading: false,
          error: res.error,
          usingFallback: res.usingFallback,
        });
      })
      .catch(() => {
        if (!active) return;
        setState({ data: initial, loading: false, error: null, usingFallback: true });
      });

    return () => {
      active = false;
    };
    // `loader` is a stable module-level function in every call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
