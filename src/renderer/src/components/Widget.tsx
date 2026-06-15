import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "../store";
import { useProgress } from "../hooks/useProgress";
import { player } from "../api";
import type { RepeatMode, Track } from "@shared/types";
import PixelIcon from "./PixelIcon";
import Cover from "./Cover";
import FoolCanvas from "./FoolCanvas";
import Corners from "./Corners";
import foolFigure from "../assets/fool-figure.png";
import foolSeal from "../assets/fool-seal.png";

interface Ctrl {
  setPlaying(b: boolean): void;
  burst(x?: number, y?: number): void;
  redraw(): void;
  destroy(): void;
}

const HUES = ["crimson", "silver", "candle"];
function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}
function coverFor(t?: Track | null) {
  if (!t) return { seed: 7, hue: "crimson" };
  const h = hashStr(t.id || t.uri || t.name);
  return { seed: (h % 97) + 1, hue: HUES[h % 3] };
}
function fmt(sec: number): string {
  sec = Math.max(0, Math.floor(sec));
  return Math.floor(sec / 60) + ":" + ((sec % 60) < 10 ? "0" : "") + (sec % 60);
}
const ORDER: RepeatMode[] = ["off", "context", "track"];

export default function Widget() {
  const snap = useStore((s) => s.snapshot);
  const queue = useStore((s) => s.queue);
  const collapsed = useStore((s) => s.collapsed);
  const setCollapsed = useStore((s) => s.setCollapsed);
  const progressMs = useProgress(snap);
  const sceneRef = useRef<Ctrl | null>(null);

  const track = snap?.track ?? null;
  const durMs = track?.durationMs ?? 0;
  const playing = !!snap?.isPlaying;
  const vol = snap?.device?.volumePercent ?? 70;
  const shuffle = !!snap?.shuffle;
  const repeatMode: RepeatMode = snap?.repeat ?? "off";
  const pct = durMs ? Math.min(100, (progressMs / durMs) * 100) : 0;

  const [fav, setFav] = useState(false);
  useEffect(() => { setFav(!!track?.isSaved); }, [track?.id, track?.isSaved]);

  const togglePlay = () => {
    if (playing) player.pause();
    else { player.play(); sceneRef.current?.burst(); }
  };
  const seek = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    player.seek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * durMs);
  };
  const setVolume = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    player.setVolume(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * 100));
  };
  const cycleRepeat = () => player.setRepeat(ORDER[(ORDER.indexOf(repeatMode) + 1) % 3]);
  const cov = coverFor(track);

  // ── MINI ───────────────────────────────────────────────────────────
  if (collapsed) {
    return (
      <div className="elo-mini">
        <Corners />
        <div className="elo-drag" />
        <span className="elo-c-pin" />
        <div className="elo-mini-stage" onClick={() => setCollapsed(false)} title="Expandir o Louco">
          <FoolCanvas className="elo-atmo" playing={playing} logicalW={130} logicalH={110} atmosphereOnly sceneRef={sceneRef} />
          <img className="elo-mini-seal elo-art-float" src={foolSeal} alt="" />
          <div className="elo-mini-grad" />
        </div>
        <div className="elo-mini-info">
          <div className="elo-mini-title">{track?.name ?? "O Louco aguarda"}</div>
          <div className="elo-mini-artist">{track?.artists.join(", ") ?? "acima da bruma"}</div>
          <div className="elo-mini-ctrls">
            <button className="elo-btn" onClick={() => player.previous()} title="Anterior"><PixelIcon name="prev" size={15} /></button>
            <button className="elo-btn elo-play" onClick={togglePlay} title={playing ? "Pausar" : "Tocar"}>
              <span className="glyph"><PixelIcon name={playing ? "pause" : "play"} size={15} /></span>
            </button>
            <button className="elo-btn" onClick={() => player.next()} title="Próxima"><PixelIcon name="next" size={15} /></button>
          </div>
        </div>
        <div className="elo-c-prog"><i style={{ width: pct + "%" }} /></div>
      </div>
    );
  }

  // ── EXPANDIDO ──────────────────────────────────────────────────────
  return (
    <div className="elo-expanded">
      <Corners />
      <div className="elo-header">
        <div className="elo-h-halo" aria-hidden />
        <FoolCanvas className="elo-atmo" playing={playing} logicalW={160} logicalH={100} atmosphereOnly sceneRef={sceneRef} />
        <img className="elo-hero elo-art-float" src={foolFigure} alt="" />
        <div className="elo-h-grad" />
        <div className="elo-h-fog" aria-hidden />
        <div className="elo-h-label">{playing ? "◈ uma visão de…" : "◈ a visão repousa"}</div>
        <button className="elo-collapse" onClick={() => setCollapsed(true)} title="Recolher"><PixelIcon name="cross" size={12} /></button>
      </div>

      <div className="elo-body">
        <div className="elo-now">
          <div className={"elo-cover" + (playing ? " spin" : "")}>
            <Cover seed={cov.seed} hue={cov.hue} artUrl={track?.artUrl} />
          </div>
          <div className="elo-meta">
            <div className="elo-title">{track?.name ?? "O Louco aguarda"}</div>
            <div className="elo-artist">{track?.artists.join(", ") ?? "acima da bruma"}</div>
          </div>
          <button className={"elo-fav" + (fav ? " on" : "")} onClick={() => setFav((f) => !f)} title="Marcar visão">
            <img src={foolSeal} alt="" />
          </button>
        </div>

        <div className="elo-seek">
          <div className="elo-track" onClick={seek}>
            <div className="elo-fill" style={{ width: pct + "%" }} />
          </div>
          <div className="elo-times">
            <span>{fmt(progressMs / 1000)}</span>
            <span>-{fmt((durMs - progressMs) / 1000)}</span>
          </div>
        </div>

        <div className="elo-controls">
          <button className={"elo-btn" + (shuffle ? " active" : "")} onClick={() => player.setShuffle(!shuffle)} title="Embaralhar o destino"><PixelIcon name="shuffle" size={18} /></button>
          <button className="elo-btn" onClick={() => player.previous()} title="Visão anterior"><PixelIcon name="prev" size={18} /></button>
          <button className="elo-btn elo-play" onClick={togglePlay} title={playing ? "Pausar" : "Tocar"}>
            <span className="seal-bg"><img src={foolSeal} alt="" /></span>
            <span className="glyph"><PixelIcon name={playing ? "pause" : "play"} size={18} /></span>
          </button>
          <button className="elo-btn" onClick={() => player.next()} title="Próxima visão"><PixelIcon name="next" size={18} /></button>
          <button className={"elo-btn" + (repeatMode !== "off" ? " active" : "")} onClick={cycleRepeat} title={repeatMode === "track" ? "Repetir uma visão" : "Repetir o ciclo"}><PixelIcon name={repeatMode === "track" ? "repeat1" : "repeat"} size={18} /></button>
        </div>

        <div className="elo-vol">
          <button onClick={() => player.setVolume(vol > 0 ? 0 : 60)} title="Silenciar"><PixelIcon name={vol === 0 ? "mute" : "volume"} size={16} /></button>
          <div className="elo-vol-track" onClick={setVolume}>
            <div className="elo-vol-fill" style={{ width: vol + "%" }} />
          </div>
          <span style={{ fontFamily: "var(--font-ui)", fontSize: 10, color: "var(--silver-3)", width: 22, textAlign: "right" }}>{vol}</span>
        </div>

        <div className="elo-queue">
          <div className="elo-q-head">
            <PixelIcon name="queue" size={13} color="var(--silver-2)" />
            <span className="elo-q-title">Próximas visões</span>
            <span className="elo-q-rule" />
          </div>
          <div className="elo-q-list">
            {queue.length === 0 && <div className="elo-q-a" style={{ padding: "6px" }}>a bruma está quieta</div>}
            {queue.map((q, i) => {
              const qc = coverFor(q as unknown as Track);
              return (
                <div key={q.id + i} className="elo-q-item">
                  <span className="elo-q-num">{i + 1}</span>
                  <div className="elo-q-cover"><Cover seed={qc.seed} hue={qc.hue} artUrl={q.artUrl} /></div>
                  <div className="elo-q-meta">
                    <div className="elo-q-t">{q.name}</div>
                    <div className="elo-q-a">{q.artists.join(", ")}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
