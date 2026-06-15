import { shell } from "electron";
import { createServer, type Server } from "node:http";
import { SPOTIFY } from "../spotify-config";
import { makePkce } from "./pkce";
import { clearTokens, loadTokens, saveTokens, type Tokens } from "./tokenStore";

let tokens: Tokens | null = null;
let refreshing: Promise<string | null> | null = null;

export function initAuth(): void {
  tokens = loadTokens();
}
export function isConnected(): boolean {
  return !!tokens;
}
export function logout(): void {
  tokens = null;
  clearTokens();
}

const redirectFor = (port: number) => `http://127.0.0.1:${port}/callback`;

function listen(port: number): Promise<Server> {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.once("error", reject);
    s.listen(port, "127.0.0.1", () => resolve(s));
  });
}

export async function login(): Promise<boolean> {
  const { verifier, challenge, state } = makePkce();

  let server: Server | null = null;
  let port = 0;
  for (const p of SPOTIFY.ports) {
    try {
      server = await listen(p);
      port = p;
      break;
    } catch {
      /* port busy, try next */
    }
  }
  if (!server || !port) return false;
  const redirect = redirectFor(port);

  return new Promise<boolean>((resolve) => {
    const srv = server as Server;
    const done = (ok: boolean) => {
      try { srv.close(); } catch { /* */ }
      resolve(ok);
    };
    srv.on("request", async (req, res) => {
      const url = new URL(req.url || "", redirect);
      if (!url.pathname.startsWith("/callback")) {
        res.writeHead(404);
        res.end();
        return;
      }
      const code = url.searchParams.get("code");
      const st = url.searchParams.get("state");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(
        "<!doctype html><meta charset='utf-8'><body style='margin:0;background:#0b0e14;color:#e8eaee;font-family:system-ui;display:grid;place-items:center;height:100vh;text-align:center'>" +
          "<div><div style='font-size:42px'>◈</div><h2>O espelho despertou.</h2><p style='color:#9da3b4'>Pode fechar esta aba e voltar ao widget.</p></div></body>",
      );
      if (!code || st !== state) return done(false);
      done(await exchange(code, verifier, redirect));
    });

    const authUrl =
      "https://accounts.spotify.com/authorize?" +
      new URLSearchParams({
        client_id: SPOTIFY.clientId,
        response_type: "code",
        redirect_uri: redirect,
        code_challenge_method: "S256",
        code_challenge: challenge,
        state,
        scope: SPOTIFY.scopes.join(" "),
      }).toString();
    shell.openExternal(authUrl);
  });
}

async function exchange(code: string, verifier: string, redirect: string): Promise<boolean> {
  try {
    const r = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirect,
        client_id: SPOTIFY.clientId,
        code_verifier: verifier,
      }),
    });
    if (!r.ok) return false;
    const d = (await r.json()) as { access_token: string; refresh_token: string; expires_in: number };
    tokens = { access: d.access_token, refresh: d.refresh_token, expiresAt: Date.now() + d.expires_in * 1000 };
    saveTokens(tokens);
    return true;
  } catch {
    return false;
  }
}

export async function getAccessToken(): Promise<string | null> {
  if (!tokens) return null;
  if (Date.now() < tokens.expiresAt - 60000) return tokens.access;
  if (refreshing) return refreshing;
  refreshing = (async () => {
    try {
      const r = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          refresh_token: tokens!.refresh,
          client_id: SPOTIFY.clientId,
        }),
      });
      if (!r.ok) {
        if (r.status === 400) logout(); // refresh revoked
        return null;
      }
      const d = (await r.json()) as { access_token: string; refresh_token?: string; expires_in: number };
      tokens = { access: d.access_token, refresh: d.refresh_token || tokens!.refresh, expiresAt: Date.now() + d.expires_in * 1000 };
      saveTokens(tokens);
      return tokens.access;
    } catch {
      return null;
    } finally {
      refreshing = null;
    }
  })();
  return refreshing;
}
