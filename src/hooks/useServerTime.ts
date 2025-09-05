import { useCallback, useEffect, useRef, useState } from "react";

type TimePayload = { time: number };

export function useServerTime({ auto = true }: { auto?: boolean;} = {}) {
  const [time, setTime] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const getTime = useCallback(async () => {
    setLoading(true); 
    setErr(null);
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    try {
      const res = await fetch(`/api/time`, { signal: abortRef.current.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: TimePayload = await res.json();
      setTime(data.time);
    } catch (e: any) {
      if (e.name !== "AbortError") setErr("No pude obtener la hora 😿");
    } finally {
      setLoading(false);
      abortRef.current = null; // limpia referencia
    }
  }, []);

  useEffect(() => {
    if (!auto) return;
    getTime();
    return () => abortRef.current?.abort();
  }, [auto, getTime]);

  return { time, loading, err, getTime };
}
