import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { site, works } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });

const title = "David Olatoye | Painter, Ibadan";
const description =
  "Paintings by David Olatoye: interiors full of books, borrowed masterpieces and the people we love. Painted in Ibadan, Nigeria. Enquire about works, commissions and within-price sales.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | davidolatoye" },
  description,
  keywords: ["David Olatoye", "davidolatoye", "olatoyedavid", "Nigerian painter", "Ibadan artist", "interior paintings", "contemporary African art", "Tête-à-Tête Pi Artworks"],
  authors: [{ name: site.name }],
  openGraph: { title, description, url: site.url, siteName: site.brand, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#F3ECE4" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  homeLocation: { "@type": "Place", name: site.city },
  sameAs: [site.instagram.href, site.instagramAlt.href],
  subjectOf: works.map((w) => ({ "@type": "VisualArtwork", name: w.title, artform: "Painting", image: `${site.url}${w.cover.src}` })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
