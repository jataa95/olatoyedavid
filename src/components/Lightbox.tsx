"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/content/site";

export function Lightbox({ title, images, start = 0, onClose }: { title: string; images: Img[]; start?: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => setI((n) => (n + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("locked");
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.classList.remove("locked");
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [go, onClose]);

  const cur = images[i];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title}, view ${i + 1} of ${images.length}`} onClick={onClose}>
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <p>
          <span className="serif">{title}</span>
          <span className="lightbox__count">
            {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            {cur.caption ? ` · ${cur.caption}` : ""}
          </span>
        </p>
        <button ref={closeRef} className="round-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__img" style={{ aspectRatio: cur.ratio }}>
          <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="90vw" />
        </div>
      </div>
      {images.length > 1 && (
        <div className="lightbox__nav" onClick={(e) => e.stopPropagation()}>
          <button className="round-btn" onClick={() => go(-1)} aria-label="Previous view">
            ‹
          </button>
          <div className="lightbox__thumbs">
            {images.map((im, n) => (
              <button key={im.src + n} className={n === i ? "is-on" : ""} onClick={() => setI(n)} aria-label={`View ${n + 1}${im.caption ? `: ${im.caption}` : ""}`}>
                <Image src={im.src} alt="" fill sizes="80px" />
              </button>
            ))}
          </div>
          <button className="round-btn" onClick={() => go(1)} aria-label="Next view">
            ›
          </button>
        </div>
      )}
    </div>
  );
}
