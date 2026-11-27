import type { ReactNode } from "react";

/** Monogram: a "D" and "O" inside an arched frame, echoing the arches used throughout the site. */
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 40V20a16 16 0 0 1 32 0v20z" fill="var(--accent)" />
      <text x="20" y="31" textAnchor="middle" fontFamily="var(--font-serif), Georgia, serif" fontSize="19" fontStyle="italic" fill="var(--paper)">
        DO
      </text>
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{children}</p>;
}

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pill({ href, children, dark = false, onClick }: { href?: string; children: ReactNode; dark?: boolean; onClick?: () => void }) {
  const cls = `pill ${dark ? "pill--dark" : ""}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="pill__dot">
        <Arrow />
      </span>
    </>
  );
  return href ? (
    <a href={href} className={cls} onClick={onClick}>
      {inner}
    </a>
  ) : (
    <button type="button" className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}
