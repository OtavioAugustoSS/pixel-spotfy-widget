import { useEffect, useRef, useState } from "react";
import type { PlayerSnapshot } from "@shared/types";

// Interpola o progresso localmente (rAF) entre updates do servidor (~1s).
export function useProgress(snap: PlayerSnapshot | null): number {
  const [ms, setMs] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    if (!snap) {
      setMs(0);
      return;
    }
    const tick = () => {
      const base = snap.progressMs + (snap.isPlaying ? Date.now() - snap.timestamp : 0);
      setMs(Math.min(base, snap.durationMs));
      raf.current = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf.current);
  }, [snap]);
  return ms;
}
