import { create } from "zustand";
import type { PlayerSnapshot, QueueItem } from "@shared/types";
import type { AuthStatus } from "@shared/ipc-contract";
import { auth, player, queue, ui } from "./api";

interface State {
  collapsed: boolean;
  snapshot: PlayerSnapshot | null;
  queue: QueueItem[];
  auth: AuthStatus | null;
  setCollapsed: (v: boolean) => void;
}

export const useStore = create<State>((set) => ({
  collapsed: true,
  snapshot: null,
  queue: [],
  auth: null,
  setCollapsed: (v) => {
    ui.setCollapsed(v);
    set({ collapsed: v });
  },
}));

// streams
player.onState((s) => useStore.setState({ snapshot: s }));
void player.getState().then((s) => { if (s) useStore.setState({ snapshot: s }); }).catch(() => {});
void queue.get().then((q) => useStore.setState({ queue: q })).catch(() => {});
queue.onUpdate?.((q) => useStore.setState({ queue: q }));
void auth.status().then((a) => useStore.setState({ auth: a })).catch(() => {});
auth.onChange((a) => useStore.setState({ auth: a }));
