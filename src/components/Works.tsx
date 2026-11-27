"use client";

import Image from "next/image";
import { useState } from "react";
import { works, type Work } from "@/content/site";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { Pill } from "./ui";

export function enquireAbout(title: string) {
  window.dispatchEvent(new CustomEvent("enquire", { detail: title }));
}

export function Works() {
  const [open, setOpen] = useState<Work | null>(null);
  return (
    <>
      <ol className="works">
        {works.map((w, i) => {
          const wide = w.cover.ratio > 1.2;
          return (
            <li key={w.slug} className={`work ${i % 2 ? "work--flip" : ""} ${wide ? "work--wide" : ""}`}>
              <Reveal className="work__media">
                <span className="work__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <button className="work__frame" onClick={() => setOpen(w)} aria-label={`Open ${w.title}, ${w.views.length} views`}>
                  <span className="work__img" style={{ aspectRatio: w.cover.ratio }}>
                    <Image src={w.cover.src} alt={w.cover.alt} fill sizes="(max-width: 900px) 92vw, 55vw" />
                  </span>
                </button>
                <span className="work__inset" aria-hidden="true">
                  <Image src={w.inset.src} alt="" fill sizes="160px" />
                </span>
              </Reveal>
              <Reveal className="work__text" delay={120}>
                <p className="tagline">
                  <i className="dot" /> {w.tag}
                </p>
                <h3 className="work__title">{w.title}</h3>
                <p className="work__blurb">{w.blurb}</p>
                <dl className="specs">
                  <div>
                    <dt>Medium</dt>
                    <dd>{w.medium}</dd>
                  </div>
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{w.size}</dd>
                  </div>
                  <div>
                    <dt>Shown</dt>
                    <dd>{w.shown}</dd>
                  </div>
                </dl>
                <div className="work__actions">
                  <Pill dark onClick={() => setOpen(w)}>
                    See all {w.views.length} views
                  </Pill>
                  <a className="link" href="#enquire" onClick={() => enquireAbout(w.title)}>
                    Enquire
                  </a>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
      {open && <Lightbox title={open.title} images={open.views} onClose={() => setOpen(null)} />}
    </>
  );
}
