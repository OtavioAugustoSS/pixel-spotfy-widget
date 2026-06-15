import { getAccessToken } from "../auth/spotifyAuth";

const API = "https://api.spotify.com/v1";

async function req(path: string, opts: RequestInit = {}, retry = true): Promise<Response | null> {
  const tok = await getAccessToken();
  if (!tok) return null;
  let res: Response;
  try {
    res = await fetch(API + path, { ...opts, headers: { Authorization: `Bearer ${tok}`, ...(opts.headers || {}) } });
  } catch {
    return null;
  }
  if (res.status === 401 && retry) return req(path, opts, false);
  return res;
}

export async function getMe(): Promise<any | null> {
  const r = await req("/me");
  return r && r.ok ? r.json() : null;
}

export async function getPlayer(): Promise<any | null> {
  const r = await req("/me/player");
  if (!r) return null;
  if (r.status === 204) return { none: true };
  return r.ok ? r.json() : null;
}

export async function getQueue(): Promise<any | null> {
  const r = await req("/me/player/queue");
  return r && r.ok ? r.json() : null;
}

export async function isSaved(id: string | null): Promise<boolean> {
  if (!id) return false;
  const r = await req(`/me/tracks/contains?ids=${id}`);
  if (!r || !r.ok) return false;
  const a = (await r.json()) as boolean[];
  return !!a[0];
}

// ── controles (exigem Premium; falham silenciosamente em conta free) ──
export const play = () => void req("/me/player/play", { method: "PUT" });
export const pause = () => void req("/me/player/pause", { method: "PUT" });
export const next = () => void req("/me/player/next", { method: "POST" });
export const previous = () => void req("/me/player/previous", { method: "POST" });
export const seek = (ms: number) => void req(`/me/player/seek?position_ms=${Math.round(ms)}`, { method: "PUT" });
export const setVolume = (p: number) => void req(`/me/player/volume?volume_percent=${Math.round(p)}`, { method: "PUT" });
export const setShuffle = (s: boolean) => void req(`/me/player/shuffle?state=${s}`, { method: "PUT" });
export const setRepeat = (m: string) => void req(`/me/player/repeat?state=${m}`, { method: "PUT" });
export const setSaved = (saved: boolean, id: string | null) => {
  if (id) void req(`/me/tracks?ids=${id}`, { method: saved ? "PUT" : "DELETE" });
};
