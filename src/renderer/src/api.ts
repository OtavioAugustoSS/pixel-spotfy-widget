// Usa a ponte real (window.api) quando em Electron; cai no mock no browser/dev.
import type { AuthApi, PlayerApi, QueueApi, UiApi } from "@shared/ipc-contract";
import { mockPlayer, mockQueue } from "./mock";

const pre = typeof window !== "undefined" ? window.api : undefined;

export const ui: UiApi =
  pre?.ui ?? { setInteractive: () => {}, setCollapsed: () => {}, quit: () => {} };

export const player: PlayerApi = pre?.player ?? mockPlayer;
export const queue: QueueApi = pre?.queue ?? mockQueue;

// no browser (sem window.api) finge conectado p/ ver o widget com dados mock
const mockAuth: AuthApi = {
  login: async () => ({ connected: true, premium: true, displayName: "Mock" }),
  logout: async () => {},
  status: async () => ({ connected: true, premium: true, displayName: "Mock" }),
  onChange: () => {},
};
export const auth: AuthApi = pre?.auth ?? mockAuth;
