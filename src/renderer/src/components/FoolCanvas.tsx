import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import { mount } from "../lib/foolScene";

interface Ctrl {
  setPlaying(b: boolean): void;
  burst(x?: number, y?: number): void;
  redraw(): void;
  destroy(): void;
}

interface Props {
  playing: boolean;
  logicalW: number;
  logicalH: number;
  className?: string;
  figure?: boolean;
  seal?: boolean;
  atmosphereOnly?: boolean;
  sceneRef?: MutableRefObject<Ctrl | null>;
}

export default function FoolCanvas({ playing, logicalW, logicalH, className, figure, seal, atmosphereOnly, sceneRef }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctrl = mount(ref.current, { logicalW, logicalH, playing, figure, seal, atmosphereOnly }) as Ctrl;
    if (sceneRef) sceneRef.current = ctrl;
    return () => ctrl.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (sceneRef && sceneRef.current) sceneRef.current.setPlaying(playing);
  }, [playing, sceneRef]);
  return <canvas ref={ref} className={className} />;
}
