import { app, BrowserWindow, ipcMain } from "electron";
import { createWidgetWindow } from "./window";
import { saveSettings } from "./settings";
import { initAuth, isConnected, login, logout } from "./auth/spotifyAuth";
import { getMe, getQueue, next, pause, play, previous, seek, setRepeat, setSaved, setShuffle, setVolume } from "./spotify/api";
import { normalizeQueue } from "./spotify/normalize";
import { currentTrack, poke, startPolling, stopPolling } from "./spotify/poller";
import type { AuthStatus } from "../shared/ipc-contract";

let win: BrowserWindow | null = null;
let ipcReady = false;

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });

  app.whenReady().then(() => {
    initAuth();
    win = createWidgetWindow();
    attachWindow(win);
    registerIpc();
    if (isConnected()) startPolling(win);

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        win = createWidgetWindow();
        attachWindow(win);
        if (isConnected()) startPolling(win);
      }
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}

// listeners atrelados à janela específica
function attachWindow(window: BrowserWindow): void {
  let last = window.getPosition();
  window.on("move", () => {
    if (window.isDestroyed()) return;
    const [x, y] = window.getPosition();
    const dist = Math.hypot(x - last[0], y - last[1]);
    last = [x, y];
    const intensity = Math.min(1, dist / 36);
    if (intensity > 0.02) window.webContents.send("window:moved", intensity);
    saveSettings({ bounds: { x, y } });
  });
}

async function authStatus(): Promise<AuthStatus> {
  if (!isConnected()) return { connected: false, premium: false, displayName: null };
  const me = await getMe();
  return { connected: true, premium: me?.product === "premium", displayName: me?.display_name || null };
}

// handlers globais (registrados uma vez); usam o `win` do módulo
function registerIpc(): void {
  if (ipcReady) return;
  ipcReady = true;

  ipcMain.on("ui:setInteractive", (_e, interactive: boolean) => {
    if (win && !win.isDestroyed()) win.setIgnoreMouseEvents(!interactive, { forward: true });
  });
  ipcMain.on("ui:setCollapsed", () => { /* janela é fixa */ });
  ipcMain.on("ui:quit", () => app.quit());

  // ── auth ──
  ipcMain.handle("auth:login", async () => {
    const ok = await login();
    if (ok && win) startPolling(win);
    const s = await authStatus();
    win?.webContents.send("auth:status", s);
    return s;
  });
  ipcMain.handle("auth:logout", async () => {
    stopPolling();
    logout();
    win?.webContents.send("auth:status", { connected: false, premium: false, displayName: null });
  });
  ipcMain.handle("auth:status", async () => authStatus());

  // ── player ── (estado real vem por push 'player:state' do poller)
  ipcMain.handle("player:getState", async () => null);
  ipcMain.on("player:play", () => { play(); poke(); });
  ipcMain.on("player:pause", () => { pause(); poke(); });
  ipcMain.on("player:next", () => { next(); poke(); });
  ipcMain.on("player:previous", () => { previous(); poke(); });
  ipcMain.on("player:seek", (_e, ms: number) => { seek(ms); poke(); });
  ipcMain.on("player:setVolume", (_e, p: number) => { setVolume(p); poke(); });
  ipcMain.on("player:setShuffle", (_e, s: boolean) => { setShuffle(s); poke(); });
  ipcMain.on("player:setRepeat", (_e, m: string) => { setRepeat(m); poke(); });
  ipcMain.on("player:setSaved", (_e, saved: boolean) => { setSaved(saved, currentTrack()); poke(); });

  // ── queue ──
  ipcMain.handle("queue:get", async () => normalizeQueue(await getQueue()));
}
