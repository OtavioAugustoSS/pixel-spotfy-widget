# Espelho do Louco — Pixel Spotify Widget

Widget de desktop (Electron) que flutua na tela como um **companheiro do Spotify**,
no tema de **Lord of the Mysteries** (Klein Moretti / "O Louco"). Pixel-art,
2 modos (mini + expandido), espelha e controla o teu Spotify via Web API (OAuth PKCE).

## Rodar (dev)
```bash
npm install
npm run dev
```

## Build / empacotar
```bash
npm run build      # bundla main + preload + renderer
npm run dist       # gera o instalador/.exe (Windows) via electron-builder
```

## Spotify
- Client ID público (PKCE, sem secret) em `src/main/spotify-config.ts`.
- Ao abrir, clique **Conectar Spotify** → login no navegador → volta sozinho.
- **Ler/seguir** funciona sempre; **controlar** (play/pause/seek/volume) exige
  **Premium** + um device ativo tocando.

## Estrutura
- `src/main/` — processo principal: janela flutuante, OAuth PKCE (`auth/`),
  Spotify Web API + poller (`spotify/`).
- `src/preload/` — ponte segura (contextBridge).
- `src/renderer/` — UI React (componentes `.elo-*`, cena `foolScene`, tokens).
- `design-handoff/` — design system "claude design" de referência.

> Em desenvolvimento. Design: handoff do claude design + arte pixel (Gemini).
