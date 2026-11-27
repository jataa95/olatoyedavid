# David Olatoye: artist site

A single-page portfolio for the painter David Olatoye ([@olatoyedavid](https://www.instagram.com/olatoyedavid/)), built with Next.js 16.

## Develop

```bash
npm install
npm run dev
```

## Where things live

- `src/content/site.ts`: all copy, works, exhibitions, FAQs and media lists. Edit this file to change content.
- `public/works/`: optimised artwork and exhibition photos (max 2000px).
- `public/video/`: muted H.264 clips with poster frames. They load only when scrolled into view.
- `src/app/globals.css`: design tokens and styles. The palette is taken from the paintings: plaster, Tête-à-Tête burgundy, pink rooms and mustard velvet.

## To confirm with David

These are marked `TODO` in `src/content/site.ts`:

- [ ] Artwork titles. Only *The Kiss* is legible on a canvas; the rest are working titles.
- [ ] Medium, dimensions and year for each work.
- [ ] AINA exhibition title, city and dates.
- [ ] Studio email. Until one is set, the enquiry form copies the message and opens an Instagram DM.
- [ ] Confirm the portrait in "The Artist" (cropped from an AINA opening photo) is David.
- [ ] Production domain (`site.url`).
