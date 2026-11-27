"use client";

import { useEffect, useRef, useState } from "react";
import type { Clip } from "@/content/site";

/** Muted, looping clip that only loads and plays while on screen. Respects reduced motion (shows a play button instead). */
export function AutoVideo({ clip, className = "", label = true }: { clip: Clip; className?: string; label?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(rm);
    if (rm) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={`clip ${className}`} style={{ aspectRatio: clip.ratio }}>
      <video
        ref={ref}
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={clip.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {reduced && !playing && (
        <button className="clip__play" onClick={() => ref.current?.play()} aria-label={`Play: ${clip.label}`}>
          ▶
        </button>
      )}
      {label && (
        <figcaption>
          <i className="dot" /> {clip.label}
        </figcaption>
      )}
    </figure>
  );
}
