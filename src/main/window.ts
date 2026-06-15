import { BrowserWindow, screen, shell } from "electron";
import { join } from "node:path";
import { loadSettings, saveSettings } from "./settings";

// Janela grande, transparente e fixa: o CONTEÚDO anima (colapsar/expandir),
// as áreas vazias viram click-through. Não redimensionamos a janela do SO.
export const WIN_WIDTH = 460;
export const WIN_HEIGHT = 700;

export function createWidgetWindow(): BrowserWindow {
  const settings = loadSettings();

  const win = new BrowserWindow({
    width: WIN_WIDTH,
    height: WIN_HEIGHT,
    show: false,
    frame: false,
    transparent: true,
    hasShadow: false,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    backgroundColor: "#00000000",
    roundedCorners: false,
    alwaysOnTop: true,
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // acima da maioria das janelas (mas abaixo de jogos em fullscreen exclusivo)
  win.setAlwaysOnTop(true, "screen-saver");

  const place = clampToWorkArea(settings.bounds);
  win.setPosition(place.x, place.y);

  // começa click-through; o conteúdo do widget reativa o mouse ao passar por cima
  win.setIgnoreMouseEvents(true, { forward: true });

  if (process.env["ELECTRON_RENDERER_URL"]) {
    win.loadURL(process.env["ELECTRON_RENDERER_URL"]);
  } else {
    win.loadFile(join(__dirname, "../renderer/index.html"));
  }

  win.once("ready-to-show", () => win.show());

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e) => e.preventDefault());

  let saveTimer: ReturnType<typeof setTimeout>;
  win.on("move", () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const [x, y] = win.getPosition();
      saveSettings({ bounds: { x, y } });
    }, 400);
  });

  return win;
}

function clampToWorkArea(bounds?: { x: number; y: number }): { x: number; y: number } {
  const primary = screen.getPrimaryDisplay().workArea;
  const fallback = {
    x: primary.x + primary.width - WIN_WIDTH - 24,
    y: primary.y + 24,
  };
  if (!bounds) return fallback;

  const visible = screen.getAllDisplays().some((d) => {
    const a = d.workArea;
    return (
      bounds.x < a.x + a.width &&
      bounds.x + WIN_WIDTH > a.x &&
      bounds.y < a.y + a.height &&
      bounds.y + WIN_HEIGHT > a.y
    );
  });
  return visible ? bounds : fallback;
}
