import type { BrowserWindow } from "electron";
import { getMe, getPlayer, getQueue, isSaved } from "./api";
import { normalize, normalizeQueue } from "./normalize";

let timer: ReturnType<typeof setTimeout> | null = null;
let win: BrowserWindow | null = null;
let premium = false;
let lastTrackId: string | null = null;
let savedNow = false;
let currentTrackId: string | null = null;

export function currentTrack(): string | null {
  return currentTrackId;
}

export async function startPolling(w: BrowserWindow): Promise<void> {
  win = w;
  const me = await getMe();
  premium = me?.product === "premium";
  lastTrackId = null;
  loop();
}

export function stopPolling(): void {
  if (timer) clearTimeout(timer);
  timer = null;
  lastTrackId = null;
  currentTrackId = null;
}

/** força um ciclo rápido (após um comando) p/ UI responder logo */
export function poke(): void {
  if (!win) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(loop, 350);
}

async function loop(): Promise<void> {
  if (!win || win.isDestroyed()) return;
  let interval = 3000;
  try {
    const p = await getPlayer();
    const id = p?.item?.id || null;
    currentTrackId = id;
    if (id && id !== lastTrackId) {
      savedNow = await isSaved(id);
    } else if (!id) {
      savedNow = false;
    }
    win.webContents.send("player:state", normalize(p, premium, savedNow));

    if (id !== lastTrackId) {
      lastTrackId = id;
      const q = await getQueue();
      if (q) win.webContents.send("queue:state", normalizeQueue(q));
    }

    interval = p?.none ? 8000 : p?.is_playing ? 1000 : 3000;
  } catch {
    interval = 5000;
  }
  timer = setTimeout(loop, interval + Math.floor(Math.random() * 120));
}
