import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "David Olatoye, painter, Ibadan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const art = await readFile(join(process.cwd(), "public/works/pink-room-diptych.jpg"));
  const src = `data:image/jpeg;base64,${art.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F3ECE4", color: "#221A1C" }}>
        <div style={{ width: 520, display: "flex", flexDirection: "column", padding: 60 }}>
          <div style={{ fontSize: 18, letterSpacing: 4, color: "#7A2233" }}>PAINTER · IBADAN, NIGERIA</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 40, fontSize: 84, lineHeight: 1, fontFamily: "serif" }}>
            <span>David</span>
            <span>Olatoye</span>
          </div>
          <div style={{ marginTop: "auto", fontSize: 26, fontStyle: "italic", fontFamily: "serif", color: "#7A2233" }}>Every room holds a story.</div>
        </div>
        <div style={{ flex: 1, display: "flex", padding: "40px 40px 40px 0" }}>
          <img src={src} alt="" width={640} height={550} style={{ objectFit: "cover", borderRadius: "320px 320px 8px 8px", width: 640, height: 550 }} />
        </div>
      </div>
    ),
    size,
  );
}
