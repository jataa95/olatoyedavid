import Image from "next/image";
import { navLinks, site, works } from "@/content/site";
import { Mark } from "./ui";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__top">
        <div className="foot__call">
          <p className="foot__kicker">
            <i className="dot" /> Follow along on Instagram
          </p>
          <p className="foot__line">
            Follow the <em>studio</em>, room by room.
          </p>
          <div className="foot__ctas">
            <a className="pill pill--dark" href={site.instagram.href} target="_blank" rel="noreferrer">
              <span>Follow {site.instagram.handle}</span>
              <span className="pill__dot">↗</span>
            </a>
            <a className="foot__ig" href="#works">
              Back to the works
            </a>
          </div>
        </div>
        <ul className="foot__works" aria-label="Selected works">
          {works.slice(0, 4).map((w, i) => (
            <li key={w.slug} style={{ "--i": i } as React.CSSProperties}>
              <a href="#works" aria-label={w.title}>
                <Image src={w.cover.src} alt="" fill sizes="120px" style={{ objectPosition: w.cover.ratio > 1.2 ? "35% 50%" : "center" }} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap foot__cols">
        <div className="foot__about">
          <a href="#top" className="brand">
            <Mark />
            <span>{site.brand}</span>
          </a>
          <p>Paintings of rooms, memory and the people we love. Made by hand in Ibadan, Nigeria.</p>
        </div>
        <nav aria-label="Footer">
          <h4>Explore</h4>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div>
          <h4>Works</h4>
          {works.map((w) => (
            <a key={w.slug} href="#works">
              {w.title}
            </a>
          ))}
        </div>
        <div>
          <h4>Studio</h4>
          <span>{site.city}</span>
          <a href={site.instagram.href} target="_blank" rel="noreferrer">
            Instagram {site.instagram.handle}
          </a>
          <a href={site.instagramAlt.href} target="_blank" rel="noreferrer">
            {site.instagramAlt.handle}
          </a>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </div>
      </div>

      <div className="wrap" aria-hidden="true">
        <svg className="foot__word" viewBox="0 0 1000 150" preserveAspectRatio="xMidYMid meet">
          <text x="0" y="118" textLength="1000" lengthAdjust="spacingAndGlyphs">
            davidolatoye
          </text>
        </svg>
      </div>

      <div className="wrap foot__base">
        <span>© 2026 David Olatoye. All works and images © the artist.</span>
        <a href="#top">Back to top ↑</a>
        <a href={site.builtBy} target="_blank" rel="noreferrer">
          Built by oj.dzn
        </a>
      </div>
    </footer>
  );
}
