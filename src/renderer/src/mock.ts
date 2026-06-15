// Player simulado: faz a UI viver durante o dev (no browser e no Electron Fase 0),
// antes da integração real com o Spotify (Fase 2).
import type { PlayerApi, QueueApi } from "@shared/ipc-contract";
import type { PlayerSnapshot, QueueItem, RepeatMode } from "@shared/types";

const TRACKS = [
  { id: "t1", name: "Midnight City", artists: ["M83"], albumName: "Hurry Up, We're Dreaming", durationMs: 244000, uri: "spotify:track:t1", artUrl: null },
  { id: "t2", name: "Resonance", artists: ["HOME"], albumName: "Odyssey", durationMs: 212000, uri: "spotify:track:t2", artUrl: null },
  { id: "t3", name: "Nightcall", artists: ["Kavinsky", "Lovefoxxx"], albumName: "OutRun", durationMs: 258000, uri: "spotify:track:t3", artUrl: null },
] as const;

let idx = 0;
let progress = 42000;
let playing = true;
let shuffle = false;
let repeat: RepeatMode = "off";
let volume = 70;
let last = Date.now();
const listeners = new Set<(s: PlayerSnapshot) => void>();

function snap(): PlayerSnapshot {
  const t = TRACKS[idx];
  return {
    isPlaying: playing,
    progressMs: progress,
    durationMs: t.durationMs,
    timestamp: Date.now(),
    track: { ...t, artists: [...t.artists], isSaved: idx === 0 },
    contextLabel: "Synthwave Mix",
    device: { id: "mock", name: "Meu PC", volumePercent: volume },
    shuffle,
    repeat,
    hasActiveDevice: true,
    premium: true,
  };
}

function emit() {
  const s = snap();
  listeners.forEach((l) => l(s));
}

setInterval(() => {
  const now = Date.now();
  const dt = now - last;
  last = now;
  if (playing) {
    progress += dt;
    if (progress >= TRACKS[idx].durationMs) {
      idx = (idx + 1) % TRACKS.length;
      progress = 0;
    }
  }
  emit();
}, 1000);

export const mockPlayer: PlayerApi = {
  getState: async () => snap(),
  onState: (cb) => {
    listeners.add(cb);
    cb(snap());
    return () => listeners.delete(cb);
  },
  play: () => { playing = true; last = Date.now(); emit(); },
  pause: () => { playing = false; emit(); },
  next: () => { idx = (idx + 1) % TRACKS.length; progress = 0; emit(); },
  previous: () => { idx = (idx - 1 + TRACKS.length) % TRACKS.length; progress = 0; emit(); },
  seek: (ms) => { progress = Math.max(0, Math.min(ms, TRACKS[idx].durationMs)); last = Date.now(); emit(); },
  setVolume: (p) => { volume = Math.round(p); emit(); },
  setShuffle: (on) => { shuffle = on; emit(); },
  setRepeat: (m) => { repeat = m; emit(); },
  setSaved: () => { emit(); },
};

export const mockQueue: QueueApi = {
  get: async (): Promise<QueueItem[]> =>
    TRACKS.map((t) => ({ id: t.id, name: t.name, artists: [...t.artists], artUrl: null, uri: t.uri })),
};
