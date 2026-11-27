"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Img } from "@/content/site";

const SPEED = 35; // px per second
const MAX_U = 1.7;

/**
 * Cards laid out on the inside of a cylinder that slowly turns.
 * Each card's distance from the centre (u, normalised to half the width) sets its
 * rotation, depth and scale, so the strip curves away from the viewer at the edges.
 */
export function HeroRing({ cards }: { cards: Img[] }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    let boost = 0;
    let lastScroll = window.scrollY;

    const layout = () => {
      const W = ring.offsetWidth;
      const first = cardRefs.current[0];
      if (!first) return;
      const cw = first.offsetWidth;
      const gap = cw * 0.14;
      const step = cw + gap;
      const total = step * cards.length;
      const half = W / 2;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        // Wrap each card around the strip so the loop is seamless.
        let x = (((i * step - offset) % total) + total) % total;
        if (x > total - step) x -= total;
        x -= (total - W) / 2;
        const u = Math.max(-MAX_U, Math.min(MAX_U, (x + cw / 2 - half) / half));
        const rot = Math.max(-68, Math.min(68, -62 * u));
        const z = 340 * u * u;
        const s = 1 - 0.04 * Math.abs(u);
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${rot.toFixed(3)}deg) scale(${s.toFixed(4)})`;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      boost *= 0.92;
      offset += (SPEED + boost) * dt;
      layout();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.min(600, boost + Math.abs(y - lastScroll) * 4);
      lastScroll = y;
    };

    layout();
    if (reduced) {
      window.addEventListener("resize", layout);
      return () => window.removeEventListener("resize", layout);
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(ring);
    raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
    };
  }, [cards.length]);

  return (
    <div className="ring" ref={ringRef} aria-hidden="true">
      {cards.map((c, i) => (
        <div key={c.src} className="ring__card" ref={(el) => void (cardRefs.current[i] = el)}>
          <Image src={c.src} alt="" fill sizes="(max-width: 700px) 170px, 250px" loading={i < 5 ? "eager" : "lazy"} style={{ objectPosition: c.pos ?? "center" }} />
        </div>
      ))}
    </div>
  );
}
