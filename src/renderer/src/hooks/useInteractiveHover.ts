import { useEffect, useRef } from "react";
import { ui } from "@/api";

// Ativa o mouse da janela só quando o cursor está sobre o widget;
// fora dele, a janela é click-through (passa o clique pro desktop).
export function useInteractiveHover<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => ui.setInteractive(true);
    const off = () => ui.setInteractive(false);
    el.addEventListener("mouseenter", on);
    el.addEventListener("mouseleave", off);
    return () => {
      el.removeEventListener("mouseenter", on);
      el.removeEventListener("mouseleave", off);
    };
  }, []);
  return ref;
}
