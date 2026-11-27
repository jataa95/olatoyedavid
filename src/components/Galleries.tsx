"use client";

import Image from "next/image";
import { useState } from "react";
import { details, detailWork, stages, type Img } from "@/content/site";
import { Lightbox } from "./Lightbox";

/** Three-step stepper: the pink-room diptych from study to finished painting. */
export function Stages() {
  const [i, setI] = useState(0);
  const cur = stages[i];
  return (
    <div className="stages">
      <div className="stages__view">
        {stages.map((s, n) => (
          <div key={s.title} className={`stages__img ${n === i ? "is-on" : ""}`} aria-hidden={n !== i}>
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 900px) 92vw, 60vw" />
          </div>
        ))}
        <p className="stages__cap">
          <i className="dot" /> Stage {i + 1} of {stages.length} · {cur.title}
        </p>
      </div>
      <ol className="stages__list">
        {stages.map((s, n) => (
          <li key={s.title}>
            <button className={n === i ? "is-on" : ""} aria-pressed={n === i} onClick={() => setI(n)}>
              <span className="stages__n">0{n + 1}</span>
              <span>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Thumbnail grid that opens a lightbox. */
export function ImageGrid({ title, images, className = "" }: { title: string; images: Img[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className={`grid ${className}`}>
        {images.map((im, n) => (
          <button key={im.src + n} className="grid__item" onClick={() => setOpen(n)} aria-label={`Enlarge: ${im.alt}`}>
            <Image src={im.src} alt={im.alt} fill sizes="(max-width: 700px) 50vw, 30vw" />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox title={title} images={images} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}

export function Details() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="details">
        {details.map((d, n) => (
          <figure key={d.caption} className={`details__item details__item--${n}`}>
            <button onClick={() => setOpen(n)} aria-label={`Enlarge: ${d.alt}`}>
              <Image src={d.src} alt={d.alt} fill sizes="(max-width: 700px) 92vw, 33vw" />
            </button>
            <figcaption>
              <span className="serif">{d.caption}</span>
              <span>{detailWork[d.caption ?? ""]}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {open !== null && <Lightbox title="Up close" images={details} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
