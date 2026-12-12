# Art in Context

An interactive, museum-grade web app for exploring famous public-domain artworks surrounded by what was happening around the artist when each piece was created: life and studio process, politics and power, and culture, science, and world events.

## Features

- Dark-room spotlight gallery with smooth canvas pan/zoom into story focus regions
- Top search + horizontal strip of **10** curated public-domain artworks
- Rectangular plates (true proportions — no circular crop, no ring diagram)
- Chapter rail: Studio Process, Artist’s Life, Politics & Power, Culture & World
- **Why it matters to the painting** leads every event card
- Time reach filters and Prev/Next guided steps
- Full-screen inspect lightbox

## Curated artworks (10)

1. *The Starry Night* — Vincent van Gogh (default)
2. *The Great Wave off Kanagawa* — Katsushika Hokusai
3. *Liberty Leading the People* — Eugène Delacroix
4. *Girl with a Pearl Earring* — Johannes Vermeer
5. *The Raft of the Medusa* — Théodore Géricault
6. *Impression, Sunrise* — Claude Monet
7. *The Night Watch* — Rembrandt van Rijn
8. *Wanderer above the Sea of Fog* — Caspar David Friedrich
9. *The Birth of Venus* — Sandro Botticelli
10. *The Scream* — Edvard Munch

Images are bundled locally under `public/artworks/` and resolved with `import.meta.env.BASE_URL` for GitHub Pages.

## Live site

**https://tbezljudova-bit.github.io/art-in-context/**

Deployed from `main` via GitHub Pages (GitHub Actions).

## Local development

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build    # typecheck + production bundle
npm run preview  # serve the production build
```


## Adding a new artwork

1. Add an optimized public-domain image to `public/artworks/`.
2. Append a new object to `src/data/artworks.ts` using the `Artwork` type from `src/types/artwork.ts`.
3. Include:
   - Accurate dimensions / `aspectRatio` (width ÷ height)
   - Honest `studioProcess` duration notes (hedge estimates)
   - 8–10 verified `events` across rings `artist`, `politics`, and `world`
   - Each event needs `whyItMatters`, `context`, `linkType`, `sources`, and an `angle` for ring placement
   - Mark one especially compelling event with `featured: true`
4. Run `npm run build` to confirm types and bundling.

## Stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion

## License note

Artwork images used here are public-domain reproductions. Verify reuse terms for any new assets you add.
