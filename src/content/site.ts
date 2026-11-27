/**
 * All copy and media for the site lives here.
 *
 * Sources: the "olatoyedavid" Drive folder (artwork photos, studio and exhibition
 * clips, the Tête-à-Tête poster and a screenshot of the @olatoyedavid Instagram profile).
 *
 * TO CONFIRM WITH DAVID (marked `TODO` below):
 *  - Artwork titles. Only "The Kiss" is legible on a canvas; the other titles are
 *    working titles drawn from what each painting shows.
 *  - Medium, dimensions and year for each work (only the Tête-à-Tête triptych is dated, via the 2023 show).
 *  - The AINA exhibition title, city and date.
 *  - A studio email address. Until one is set, the enquiry form opens an Instagram DM instead.
 */

export const site = {
  name: "David Olatoye",
  /** Wordmark used in the nav, footer and metadata. */
  brand: "davidolatoye",
  url: "https://olatoyedavid.vercel.app",
  role: "Painter",
  city: "Ibadan, Oyo State, Nigeria",
  /** TODO: add the studio email. While empty, enquiries go to Instagram DMs. */
  email: "",
  instagram: { handle: "@olatoyedavid", href: "https://www.instagram.com/olatoyedavid/", dm: "https://ig.me/m/olatoyedavid" },
  instagramAlt: { handle: "@toye_david_", href: "https://www.instagram.com/toye_david_/" },
  builtBy: "https://ojdzn.vercel.app/?ref=olatoyedavid",
};

export type Img = { src: string; alt: string; ratio: number; caption?: string; /** CSS object-position when cropped */ pos?: string };

const img = (name: string, ratio: number, alt: string, caption?: string): Img => ({ src: `/works/${name}.jpg`, alt, ratio, caption });

export type Work = {
  slug: string;
  /** TODO: confirm titles with the artist (see header note). */
  title: string;
  tag: string;
  blurb: string;
  medium: string;
  size: string;
  shown: string;
  cover: Img;
  inset: Img;
  views: Img[];
};

export const works: Work[] = [
  {
    slug: "the-kiss",
    title: "A Room for The Kiss",
    tag: "Interior",
    blurb:
      "A blue velvet chair, a shelf of well-read books and a family album left open on a marble table. Above it all hangs The Kiss, a wedding portrait built up in thick white paint inside a gilded frame.",
    medium: "Painting on canvas",
    size: "On request",
    shown: "Studio",
    cover: img("kiss-room", 0.875, "Interior painting: a blue velvet chair, patterned wallpaper and a framed painting of a couple kissing"),
    inset: img("the-kiss", 0.875, "Detail: The Kiss, a bride and groom kissing, framed in raised gold"),
    views: [
      img("kiss-room-framed", 0.875, "The full painting, photographed flat", "Full view"),
      img("the-kiss", 0.875, "The Kiss, the painting within the painting", "The Kiss"),
      img("kiss-room-detail", 0.875, "Close crop of the wallpaper, frame and velvet chair", "Wallpaper & frame"),
      img("kiss-room-bw", 0.8775, "The painting in black and white", "In black & white"),
    ],
  },
  {
    slug: "the-creation-at-home",
    title: "The Creation, at Home",
    tag: "Diptych",
    blurb:
      "Michelangelo's two hands reach across the beams of a pink living room. Through the open doors, friends talk over a table in the sun and someone looks out at the pool.",
    medium: "Diptych, painting on canvas",
    size: "On request",
    shown: "AINA",
    cover: img("pink-room-diptych", 1.4907, "Diptych: a pink living room under a ceiling painted with Michelangelo's Creation of Adam"),
    inset: img("pink-room-balcony-detail", 1.4907, "Detail: a figure in pink and yellow on a balcony looking out to palm trees"),
    views: [
      img("pink-room-diptych", 1.4907, "The finished diptych, hung together", "Finished diptych"),
      img("pink-room-diptych-panels", 1.4907, "The two panels shown side by side", "The two panels"),
      img("pink-room-balcony-detail", 1.4907, "Detail of the balcony scene", "Balcony detail"),
      img("pink-room-bw", 1.4907, "The diptych in black and white", "In black & white"),
      img("pink-room-progress", 1.4907, "Work in progress: the ceiling done, the garden still blocked in", "In progress"),
    ],
  },
  {
    slug: "the-reader",
    title: "I Am Because We Are",
    tag: "Interior",
    blurb:
      "A woman disappears behind Chidiogo Akunyili-Parr's book about her mother, Dora Akunyili. She is in pink boots, with her feet up, in a library of candy-coloured spines.",
    medium: "Painting on canvas",
    size: "On request",
    shown: "Collected",
    cover: img("reading-room", 0.8, "Interior painting: a woman reading in a leather wing chair beside tall colourful bookshelves"),
    inset: img("reading-room-closeup", 0.8, "Detail: hands holding the book I Am Because We Are"),
    views: [
      img("reading-room", 0.8, "The full painting", "Full view"),
      img("reading-room-detail", 0.8, "The reader, the wing chair and the footstool", "The reader"),
      img("reading-room-closeup", 0.8, "Close-up of the painted book cover", "The book"),
    ],
  },
  {
    slug: "the-library",
    title: "Afternoon in the Library",
    tag: "Interior",
    blurb:
      "Two friends take over a mid-century room. One lies across a velvet sofa, the other scrolls on a chair, and banana leaves press against the glass outside.",
    medium: "Painting on canvas",
    size: "On request",
    shown: "Studio",
    cover: img("library-room", 1.8605, "Interior painting: two women relaxing in a room with a red ottoman, green rug and bright bookshelves"),
    inset: img("library-room-detail", 1.858, "Detail: a woman lying on a sofa behind a red table with flowers and a carafe"),
    views: [
      img("library-room", 1.8605, "The full painting", "Full view"),
      img("library-room-detail", 1.858, "Detail of the sofa and red ottoman", "On the sofa"),
    ],
  },
  {
    slug: "tete-a-tete",
    title: "The Dreamer",
    tag: "Triptych · 2023",
    blurb:
      "Across three panels, a figure in white floats inside an oval mirror above a daybed and a desk of roses. It was shown in Tête-à-Tête at Pi Artworks, London.",
    medium: "Triptych, painting on canvas",
    size: "On request",
    shown: "Pi Artworks London, 2023",
    cover: img("maroon-triptych", 1.7717, "Triptych: a maroon room with an oval mirror showing a floating figure, a patterned daybed and a wooden desk"),
    inset: img("maroon-triptych-detail", 1.7582, "Detail: roses in a glass vase dripping paint onto a wooden desk"),
    views: [
      img("maroon-triptych", 1.7717, "The full triptych", "Full view"),
      img("maroon-triptych-detail", 1.7582, "Detail of the roses and desk", "Roses, dripping"),
      img("tete-a-tete-poster", 1.7632, "Tête-à-Tête exhibition poster, Pi Artworks London, 2023", "Exhibition poster"),
    ],
  },
];

export const heroCards: Img[] = [
  { ...img("kiss-room", 0.875, "A Room for The Kiss"), pos: "50% 40%" },
  { ...img("reading-room-closeup", 0.8, "I Am Because We Are, detail") },
  { ...img("pink-room-diptych", 1.49, "The Creation, at Home"), pos: "28% 50%" },
  { ...img("the-kiss", 0.875, "The Kiss") },
  { ...img("library-room-detail", 1.86, "Afternoon in the Library, detail"), pos: "62% 50%" },
  { ...img("reading-room", 0.8, "I Am Because We Are") },
  { ...img("maroon-triptych-detail", 1.76, "The Dreamer, detail"), pos: "30% 50%" },
  { ...img("pink-room-balcony-detail", 1.49, "The Creation, at Home, detail"), pos: "50% 50%" },
];

export const stages = [
  {
    title: "The study",
    text: "The room is laid in loosely first: walls, windows and furniture, with the colour still finding its way.",
    image: img("pink-room-sketch", 1.4913, "An early study of the pink room with red curtains and a pink rug"),
  },
  {
    title: "The borrowed ceiling",
    text: "Art history is painted in as part of the architecture. Here Michelangelo's Creation is laid out across two canvases before the room below is resolved.",
    image: img("pink-room-progress", 1.4907, "Work in progress: the Creation ceiling painted and the garden only outlined"),
  },
  {
    title: "People & light",
    text: "Figures, shadows and the view outside come last. Beams are laid over the fresco and the sun falls across the terrace.",
    image: img("pink-room-diptych", 1.4907, "The finished diptych"),
  },
];

export const details: Img[] = [
  img("the-kiss", 0.875, "Raised white paint and a gilded frame", "Impasto & Gold"),
  img("reading-room-closeup", 0.8, "A painted book cover held in dark hands", "The Book"),
  img("maroon-triptych-detail", 1.7582, "Roses dripping paint onto a desk", "Roses, Dripping"),
  img("library-room-detail", 1.858, "Pattern on fishnets, a striped top and a red table", "Pattern on Pattern"),
  img("kiss-room-detail", 0.875, "Octagonal wallpaper, velvet and a raised frame", "Wallpaper & Velvet"),
  img("pink-room-balcony-detail", 1.4907, "A figure on the balcony looking out", "The View Out"),
];

export const detailWork: Record<string, string> = {
  "Impasto & Gold": "A Room for The Kiss",
  "The Book": "I Am Because We Are",
  "Roses, Dripping": "The Dreamer",
  "Pattern on Pattern": "Afternoon in the Library",
  "Wallpaper & Velvet": "A Room for The Kiss",
  "The View Out": "The Creation, at Home",
};

export type Show = {
  n: string;
  kind: string;
  title: string;
  italic?: string;
  where: string;
  when: string;
  text: string;
  images: Img[];
};

export const shows: Show[] = [
  {
    n: "01",
    kind: "Two-person exhibition",
    title: "Tête-à-",
    italic: "Tête",
    where: "Pi Artworks London · 55 Eastcastle St, W1W 8EG",
    when: "25 May – 10 June 2023",
    text: "Shown with Cherry Aribisala. The poster for the show used David's maroon triptych, a dreamer floating in an oval mirror above a room of roses and patterned cloth.",
    images: [
      img("tete-a-tete-poster", 1.7632, "Tête-à-Tête exhibition poster: Cherry Aribisala and David Olatoye at Pi Artworks London"),
      img("maroon-triptych", 1.7717, "The triptych shown in Tête-à-Tête"),
    ],
  },
  {
    n: "02",
    kind: "Exhibition",
    /** TODO: confirm the AINA show title, city and dates. */
    title: "At ",
    italic: "AINA",
    where: "AINA gallery",
    when: "Opening night",
    text: "The pink-room diptych hung next to a green living room with stained-glass windows. Friends, collectors and fellow artists filled the gallery until late.",
    images: [
      img("aina-gallery-night", 1.4907, "Night view through the AINA gallery window with David's painting on the back wall"),
      img("aina-artist-green-room", 1.4907, "Two men smiling either side of a painting of a green living room with stained-glass windows"),
      img("aina-visitor", 1.4907, "A visitor photographing the pink-room painting"),
      img("aina-viewer", 1.4907, "A visitor studying the green-room painting"),
      img("aina-friends", 1.4907, "Three guests posing beside the green-room painting"),
      img("aina-guests", 1.4907, "Four guests in bright prints in front of a painting"),
      img("aina-living-art", 1.4907, "A guest pointing at the painting, captioned 'Life is a living art'"),
    ],
  },
  {
    n: "03",
    kind: "Series",
    title: "Ru",
    italic: "ins",
    where: "Works on paper & mixed media",
    when: "Ongoing",
    text: "Ballpoint portraits on paper that has been soaked, stained and torn, and painted journal pages full of notes, flowers and handwriting. In RUINS the damage becomes part of the portrait.",
    images: [
      img("ruins-drawings", 1.7582, "Four ballpoint portraits on water-stained, torn paper"),
      img("ruins-journal", 1.7582, "A painted journal page with a portrait, a red flower and notes"),
      img("ruins-mixed-media", 1.7582, "A torn painted notebook and a portrait of a young woman with flowers in her hair"),
      img("ruins-framed", 1.7582, "Three framed ballpoint portraits with torn edges"),
    ],
  },
];

export type Clip = { src: string; poster: string; label: string; ratio: number };
const clip = (name: string, label: string, ratio: number): Clip => ({ src: `/video/${name}.mp4`, poster: `/video/${name}.jpg`, label, ratio });

export const studioFilm = clip("painting-the-kiss", "In progress · The Kiss", 0.878);

export const clips: Clip[] = [
  clip("kiss-room-pan", "A Room for The Kiss", 0.875),
  clip("library-pan", "Afternoon in the Library", 0.8),
  clip("reading-room-bw", "I Am Because We Are", 0.8),
  clip("library-detail", "Up close · the red ottoman", 0.8),
  clip("pink-room-bw", "The Creation, at Home", 1.4875),
];

export const openingFilm = clip("aina-opening", "Opening night · AINA", 0.8);
export const unrolledFilm = clip("reading-room-unrolled", "Unrolled at its new home", 0.8);

export const faqs = [
  {
    q: "Are the paintings in this site available?",
    a: "Some are, some have found homes. Send a message naming the work and you'll hear back on availability, price and any similar pieces in the studio.",
  },
  {
    q: "Do you take commissions?",
    a: "Ask. Commissioned interiors can bring in your own room, the books you love or a family photograph. Share what you have in mind, the size and where it will hang.",
  },
  {
    q: "Can you ship to my country?",
    a: "Yes. Canvases can be rolled and shipped worldwide, then stretched or framed when they arrive. Delivery is arranged with each collector.",
  },
  {
    q: "What are the within-price sales?",
    a: "From time to time David opens smaller works at accessible prices, first announced on Instagram stories. Follow @olatoyedavid so you don't miss one.",
  },
  {
    q: "Can I show your work or collaborate?",
    a: "Curators, galleries and fellow artists are welcome to get in touch about exhibitions, residencies and collaborations.",
  },
];

export const navLinks = [
  { href: "#works", label: "Works" },
  { href: "#artist", label: "The Artist" },
  { href: "#exhibitions", label: "Exhibitions" },
  { href: "#studio", label: "Studio" },
  { href: "#faq", label: "FAQ" },
  { href: "#enquire", label: "Enquire" },
];
