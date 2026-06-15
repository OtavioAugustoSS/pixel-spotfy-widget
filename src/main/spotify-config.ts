// Config do Spotify (Client ID é público — usamos PKCE, sem secret).
// Usado pela Fase 1 (OAuth) no processo main.
export const SPOTIFY = {
  clientId: "ed629761fa1046bea18a6cb876566bf8",
  // tenta 8888; cai p/ 8889/8890 se ocupada (todos registrados no Dashboard)
  ports: [8888, 8889, 8890] as const,
  scopes: [
    "user-read-playback-state",
    "user-read-currently-playing",
    "user-modify-playback-state",
    "user-read-recently-played",
    "playlist-read-private",
    "playlist-read-collaborative",
    "user-read-private",
  ] as const,
};
