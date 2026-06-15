import { contextBridge, ipcRenderer } from "electron";
import type { PreloadApi } from "../shared/ipc-contract";
import type { PlayerSnapshot, QueueItem, RepeatMode } from "../shared/types";

const api: PreloadApi = {
  ui: {
    setInteractive: (v) => ipcRenderer.send("ui:setInteractive", v),
    setCollapsed: (v) => ipcRenderer.send("ui:setCollapsed", v),
    quit: () => ipcRenderer.send("ui:quit"),
    onMoved: (cb) => ipcRenderer.on("window:moved", (_e, v: number) => cb(v)),
  },
  auth: {
    login: () => ipcRenderer.invoke("auth:login"),
    logout: () => ipcRenderer.invoke("auth:logout"),
    status: () => ipcRenderer.invoke("auth:status"),
    onChange: (cb) => ipcRenderer.on("auth:status", (_e, s) => cb(s)),
  },
  player: {
    getState: () => ipcRenderer.invoke("player:getState"),
    onState: (cb: (s: PlayerSnapshot) => void) => {
      const h = (_e: unknown, s: PlayerSnapshot) => cb(s);
      ipcRenderer.on("player:state", h);
      return () => ipcRenderer.removeListener("player:state", h);
    },
    play: () => ipcRenderer.send("player:play"),
    pause: () => ipcRenderer.send("player:pause"),
    next: () => ipcRenderer.send("player:next"),
    previous: () => ipcRenderer.send("player:previous"),
    seek: (ms) => ipcRenderer.send("player:seek", ms),
    setVolume: (p) => ipcRenderer.send("player:setVolume", p),
    setShuffle: (s) => ipcRenderer.send("player:setShuffle", s),
    setRepeat: (m: RepeatMode) => ipcRenderer.send("player:setRepeat", m),
    setSaved: (s) => ipcRenderer.send("player:setSaved", s),
  },
  queue: {
    get: () => ipcRenderer.invoke("queue:get"),
    onUpdate: (cb: (q: QueueItem[]) => void) => {
      const h = (_e: unknown, q: QueueItem[]) => cb(q);
      ipcRenderer.on("queue:state", h);
      return () => ipcRenderer.removeListener("queue:state", h);
    },
  },
};

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error(error);
  }
} else {
  (window as unknown as { api: PreloadApi }).api = api;
}
