import Image from "next/image";
import { clips, heroCards, marquee, openingFilm, shows, site, studioFilm, unrolledFilm, works } from "@/content/site";
import { AutoVideo } from "@/components/AutoVideo";
import { Enquiry } from "@/components/Enquiry";
import { Faq } from "@/components/Faq";
import { Details, ImageGrid, Stages } from "@/components/Galleries";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Works } from "@/components/Works";
import { Eyebrow, Mark, Pill } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ——— Hero ——— */}
        <section className="hero">
          <div className="hero__meta wrap">
            <p>
              <em>N° 01–05</em>
              <span>Selected paintings</span>
            </p>
            <Eyebrow>Painter · Ibadan, Nigeria</Eyebrow>
            <p className="hero__meta-r">
              <em>Interiors · Portraits</em>
              <span>Painted by hand</span>
            </p>
          </div>
          <h1 className="hero__title">
            <span className="line">Every room</span>
            <span className="line">
              <em>holds</em> a story
            </span>
          </h1>
          <p className="hero__lede">
            Paintings by David Olatoye: rooms full of books, borrowed masterpieces and the people we love. From Ibadan to the world.
          </p>
          <div className="hero__cta">
            <Pill dark href="#works">
              View the Works
            </Pill>
            <a className="link" href="#enquire">
              Enquire about a painting
            </a>
          </div>
          <div className="fan" aria-hidden="true">
            {heroCards.map((c, i) => (
              <div key={c.src} className="fan__card" style={{ "--i": i - 2 } as React.CSSProperties}>
                <Image src={c.src} alt="" fill sizes="(max-width: 700px) 40vw, 22vw" fetchPriority={i === 2 ? "high" : undefined} loading={i === 2 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
        </section>

        {/* ——— Marquee ——— */}
        <div className="marquee" aria-label={marquee.join(", ")}>
          <div className="marquee__track" aria-hidden="true">
            {[...marquee, ...marquee].map((w, i) => (
              <span key={i} className={i % 2 ? "" : "it"}>
                {w} <i className="marquee__star">✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* ——— Works ——— */}
        <section id="works" className="section wrap">
          <div className="head">
            <Reveal>
              <Eyebrow>Selected works</Eyebrow>
              <h2 className="h2">
                Rooms Full of <em>Our</em> Stories
              </h2>
            </Reveal>
            <Reveal className="head__aside" delay={120}>
              <span className="count">({String(works.length).padStart(2, "0")})</span>
              <p>Pink walls under Michelangelo, a reader hidden behind a book, a wedding kiss in a gilded frame. Each painting is a room you could walk into.</p>
            </Reveal>
          </div>
          <Works />
        </section>

        {/* ——— Process stepper ——— */}
        <section className="section section--tint">
          <div className="wrap">
            <Reveal className="head head--center">
              <Eyebrow>One painting, three stages</Eyebrow>
              <h2 className="h2">
                From First Wash to <em>Final</em> Light
              </h2>
            </Reveal>
            <Stages />
          </div>
        </section>

        {/* ——— Artist ——— */}
        <section id="artist" className="artist">
          <div className="wrap artist__grid">
            <Reveal className="artist__photo">
              <Eyebrow light>The artist</Eyebrow>
              <div className="arch">
                <Image src="/works/artist.jpg" alt="David Olatoye in a grey shawl-collar jacket at the opening of his show at AINA" fill sizes="(max-width: 900px) 70vw, 28vw" />
              </div>
              <p className="artist__loc">◉ Ibadan, Oyo State, Nigeria</p>
            </Reveal>
            <Reveal className="artist__text" delay={120}>
              <h2 className="h2">
                Painter, Believer, <em>Collector</em>
              </h2>
              <p>
                David Olatoye is a painter from Ibadan. His canvases are interiors you could step into: velvet chairs, patterned wallpaper, shelves of
                candy-coloured books, and paintings hung inside the paintings. A wedding kiss in heavy white paint, Michelangelo&apos;s Creation stretched
                across a ceiling.
              </p>
              <p>
                The rooms are full of people taking their time: friends talking on a terrace, a woman lost in a book, someone floating in a mirror. Alongside
                them runs <em>RUINS</em>, a series of ballpoint portraits on weathered, torn paper.
              </p>
              <dl className="facts">
                <div>
                  <dt>Practice</dt>
                  <dd>Interior painting & portraiture</dd>
                </div>
                <div>
                  <dt>Exhibited</dt>
                  <dd>Pi Artworks London · AINA</dd>
                </div>
                <div>
                  <dt>Studio</dt>
                  <dd>Ibadan, Nigeria</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ——— Quote ——— */}
        <section className="quote wrap">
          <Eyebrow>In his words</Eyebrow>
          <Reveal as="blockquote">
            <span className="quote__mark" aria-hidden="true">
              “
            </span>
            <p>Ibadan to the world, Ibadan to the universe.</p>
            <footer>
              <Mark size={26} />
              <span>
                David Olatoye<small>{site.instagram.handle}</small>
              </span>
            </footer>
          </Reveal>
        </section>

        {/* ——— Exhibitions ——— */}
        <section id="exhibitions" className="section wrap">
          <Reveal className="head">
            <div>
              <Eyebrow>Exhibitions & series</Eyebrow>
              <h2 className="h2">
                On the <em>Walls</em>
              </h2>
            </div>
          </Reveal>
          <ol className="shows">
            {shows.map((s) => (
              <li key={s.n} className="show">
                <Reveal className="show__text">
                  <span className="show__n">{s.n}</span>
                  <p className="tagline">
                    <i className="dot" /> {s.kind}
                  </p>
                  <h3 className="show__title">
                    {s.title}
                    <em>{s.italic}</em>
                  </h3>
                  <p className="show__when">{s.when}</p>
                  <p className="show__where">{s.where}</p>
                  <p className="show__body">{s.text}</p>
                </Reveal>
                <Reveal className="show__media" delay={120}>
                  {s.n === "02" ? (
                    <div className="show__split">
                      <AutoVideo clip={openingFilm} />
                      <ImageGrid title={`${s.title}${s.italic ?? ""}`} images={s.images} className="grid--tight" />
                    </div>
                  ) : (
                    <ImageGrid title={`${s.title}${s.italic ?? ""}`} images={s.images} className={s.images.length > 2 ? "grid--2" : "grid--stack"} />
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* ——— Studio ——— */}
        <section id="studio" className="section section--tint">
          <div className="wrap studio">
            <Reveal className="studio__film">
              <AutoVideo clip={studioFilm} />
            </Reveal>
            <Reveal className="studio__text" delay={120}>
              <Eyebrow>In the studio</Eyebrow>
              <h2 className="h2">
                Built Up, <em>Layer</em> by Layer
              </h2>
              <p className="lede">The surfaces in these paintings are meant to be seen in person. Here is how they come together.</p>
              <ol className="steps">
                <li>
                  <span>01</span>
                  <div>
                    <strong>The room</strong>
                    <p>Each work starts with a space: the walls, the light through the window, where the chairs sit.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>The painting within</strong>
                    <p>A wedding photograph, a fresco, a portrait on the wall, built up thick so it rises off the canvas.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Pattern & people</strong>
                    <p>Wallpaper, wax prints and velvet come next, then the people who live there.</p>
                  </div>
                </li>
              </ol>
            </Reveal>
          </div>
          <div className="wrap reel">
            {clips.map((c) => (
              <AutoVideo key={c.src} clip={c} className={c.ratio > 1.2 ? "clip--wide" : ""} />
            ))}
          </div>
        </section>

        {/* ——— Details ——— */}
        <section className="section wrap">
          <Reveal className="head head--center">
            <Eyebrow>Surface & detail</Eyebrow>
            <h2 className="h2">
              Up Close, Every Room <em>Breathes</em>
            </h2>
          </Reveal>
          <Details />
        </section>

        {/* ——— FAQ ——— */}
        <section id="faq" className="section wrap faq-wrap">
          <Reveal className="faq-wrap__aside">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="h2">
              Before You <em>Collect</em>
            </h2>
            <p>What collectors usually ask about availability, commissions and shipping.</p>
            <AutoVideo clip={unrolledFilm} className="faq-wrap__film" />
          </Reveal>
          <div>
            <Faq />
            <div className="faq-more">
              <span className="serif">Still have a question?</span>
              <Pill href="#enquire">Ask David</Pill>
            </div>
          </div>
        </section>

        {/* ——— Band ——— */}
        <div className="band" aria-hidden="true">
          <div className="band__track">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k}>Collectors welcome · Ships worldwide · Painted by hand in Ibadan · Within-price sales on Instagram · </span>
            ))}
          </div>
        </div>

        {/* ——— Enquire ——— */}
        <section id="enquire" className="enquire">
          <div className="wrap enquire__grid">
            <Reveal className="enquire__art">
              <div className="circle">
                <Image src="/works/reading-room-detail.jpg" alt="Detail of a painting: a woman reading in a wing chair with her feet up" fill sizes="(max-width: 900px) 70vw, 30vw" />
              </div>
              <span className="seal" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path id="seal" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
                  </defs>
                  <text>
                    <textPath href="#seal">PAINTED IN IBADAN · SHIPS WORLDWIDE · </textPath>
                  </text>
                </svg>
                <i>✦</i>
              </span>
            </Reveal>
            <Reveal className="enquire__text" delay={120}>
              <Eyebrow light>Acquisitions & commissions</Eyebrow>
              <h2 className="h2">
                Let a Room of <em>Yours</em> Hold a Story
              </h2>
              <p className="lede">Ask about one of the paintings above, a commission, or the next within-price sale. David replies personally.</p>
              <Enquiry />
            </Reveal>
          </div>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <footer className="footer">
        <div className="wrap footer__grid">
          <div>
            <a href="#top" className="brand">
              <Mark />
              <span>{site.name}</span>
            </a>
            <p>Paintings of rooms, memory and the people we love. Made in Ibadan, Nigeria. From Ibadan to the world.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="#works">Works</a>
            <a href="#artist">The Artist</a>
            <a href="#exhibitions">Exhibitions</a>
            <a href="#studio">Studio</a>
            <a href="#faq">FAQ</a>
          </div>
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
            <a href={site.instagram.href} target="_blank" rel="noreferrer">
              Instagram {site.instagram.handle}
            </a>
            <a href={site.instagramAlt.href} target="_blank" rel="noreferrer">
              {site.instagramAlt.handle}
            </a>
            <span>{site.city}</span>
            <a href="#enquire" className="link">
              Start an enquiry
            </a>
          </div>
        </div>
        <p className="footer__big" aria-hidden="true">
          Olatoye
        </p>
        <div className="wrap footer__base">
          <span>© {2026} David Olatoye. All works and images © the artist.</span>
          <a href="#top">Back to top ↑</a>
          <a href={site.builtBy} target="_blank" rel="noreferrer">
            Built by oj.dzn
          </a>
        </div>
      </footer>
    </>
  );
}
