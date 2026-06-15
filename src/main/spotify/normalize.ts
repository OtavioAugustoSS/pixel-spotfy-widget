import type { PlayerSnapshot, QueueItem, RepeatMode } from "../../shared/types";

function dev(p: any) {
  return p?.device
    ? { id: p.device.id, name: p.device.name, volumePercent: p.device.volume_percent ?? 70, isActive: p.device.is_active }
    : null;
}

export function normalize(p: any, premium: boolean, saved: boolean): PlayerSnapshot {
  if (!p || p.none || !p.item) {
    return {
      isPlaying: false, progressMs: 0, durationMs: 0, timestamp: Date.now(),
      track: null, contextLabel: null, device: dev(p),
      shuffle: false, repeat: "off", hasActiveDevice: !!p?.device, premium,
    };
  }
  const it = p.item;
  return {
    isPlaying: !!p.is_playing,
    progressMs: p.progress_ms || 0,
    durationMs: it.duration_ms || 0,
    timestamp: Date.now(),
    track: {
      id: it.id,
      name: it.name,
      artists: (it.artists || []).map((a: any) => a.name),
      albumName: it.album?.name || "",
      artUrl: it.album?.images?.[0]?.url || null,
      uri: it.uri,
      durationMs: it.duration_ms || 0,
      isSaved: saved,
    },
    contextLabel: p.context?.type ? String(p.context.type) : null,
    device: dev(p),
    shuffle: !!p.shuffle_state,
    repeat: ((p.repeat_state as RepeatMode) || "off"),
    hasActiveDevice: !!p.device,
    premium,
  };
}

export function normalizeQueue(q: any): QueueItem[] {
  if (!q?.queue) return [];
  return q.queue.slice(0, 8).map((t: any) => ({
    id: t.id || t.uri,
    name: t.name,
    artists: (t.artists || []).map((a: any) => a.name),
    artUrl: t.album?.images?.[0]?.url || null,
    uri: t.uri,
  }));
}
