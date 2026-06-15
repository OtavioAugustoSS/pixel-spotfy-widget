// Tipos compartilhados entre main, preload e renderer.

export type RepeatMode = "off" | "context" | "track";

export interface Track {
  id: string;
  name: string;
  artists: string[];
  albumName: string;
  artUrl: string | null;
  uri: string;
  durationMs: number;
  isSaved?: boolean;
}

export interface QueueItem {
  id: string;
  name: string;
  artists: string[];
  artUrl: string | null;
  uri: string;
}

export interface DeviceInfo {
  id: string | null;
  name: string | null;
  type?: string;
  volumePercent: number;
  isActive?: boolean;
}

/** Snapshot normalizado do player. timestamp = Date.now() na captura (p/ interpolar). */
export interface PlayerSnapshot {
  isPlaying: boolean;
  progressMs: number;
  durationMs: number;
  timestamp: number;
  track: Track | null;
  contextLabel: string | null;
  device: DeviceInfo | null;
  shuffle: boolean;
  repeat: RepeatMode;
  hasActiveDevice: boolean;
  premium: boolean;
}
