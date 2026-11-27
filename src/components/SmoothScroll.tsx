"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial scrolling on desktop. Pauses while the menu or lightbox is open; skipped for touch and reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -20 }, autoRaf: true });
    const html = document.documentElement;
    const sync = () => (html.classList.contains("locked") ? lenis.stop() : lenis.start());
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
