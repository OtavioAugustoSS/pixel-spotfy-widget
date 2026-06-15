import { app, safeStorage } from "electron";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export interface Tokens {
  access: string;
  refresh: string;
  expiresAt: number;
}

const file = () => join(app.getPath("userData"), "spotify-tokens.bin");

export function saveTokens(t: Tokens): void {
  try {
    if (!safeStorage.isEncryptionAvailable()) return;
    writeFileSync(file(), safeStorage.encryptString(JSON.stringify(t)));
  } catch {
    /* ignore */
  }
}

export function loadTokens(): Tokens | null {
  try {
    if (!existsSync(file())) return null;
    return JSON.parse(safeStorage.decryptString(readFileSync(file()))) as Tokens;
  } catch {
    return null;
  }
}

export function clearTokens(): void {
  try {
    if (existsSync(file())) rmSync(file());
  } catch {
    /* ignore */
  }
}
