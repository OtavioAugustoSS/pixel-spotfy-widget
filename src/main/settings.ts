// Persistência simples (sem dependência nativa): JSON em userData.
import { app } from "electron";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export interface Settings {
  bounds?: { x: number; y: number };
  collapsed?: boolean;
  volume?: number;
}

const file = () => join(app.getPath("userData"), "widget-settings.json");
let cache: Settings | null = null;

export function loadSettings(): Settings {
  if (cache) return cache;
  try {
    cache = JSON.parse(readFileSync(file(), "utf-8")) as Settings;
  } catch {
    cache = {};
  }
  return cache;
}

export function saveSettings(patch: Partial<Settings>): void {
  cache = { ...loadSettings(), ...patch };
  try {
    writeFileSync(file(), JSON.stringify(cache, null, 2));
  } catch {
    /* ignora falha de escrita */
  }
}
