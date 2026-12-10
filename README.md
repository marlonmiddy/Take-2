# Thekiso Mokhele — WebGL Portfolio

This is the original Dither Blur / Three.js / Next.js carousel repository upgraded into a multi-page portfolio for Thekiso Mokhele. The original WebGL helix, shaders, post-processing, cursor trail, lil-gui controls, scroll/drag input and animation remain the foundation. The new work adds portfolio data, card-to-project navigation and the website pages around the engine.

## Run locally / Codespaces

```bash
npm install
npm run placeholders
npm run dev
```

Open the forwarded port 3000 preview. To verify a production build:

```bash
npm run build
npm start
```

## Site routes

- `/` — WebGL helix landing page. Click a canvas card to open its matching project. Scroll, drag and keyboard interaction remain handled by the original engine.
- `/work` — all 12 projects with links and category filters.
- `/category/hybrid-photography`
- `/category/ai-cinema-motion`
- `/category/editorial-cultural-narratives`
- `/category/gallery-editions`
- `/category/commercial-direction`
- `/work/guluva-1` and the other 11 individual project detail pages
- `/about`
- `/contact`

## Content and images

Portfolio data is centralized in `gl/config.js` (`CATEGORIES`, `PROJECTS`, `IMAGES`, `findWork`, `findCategory`). The category list contains five practices and 12 projects. Keep `PROJECTS` and `IMAGES` aligned in order because the carousel uses image indices as project indices.

The current SVGs in `public/placeholders/` are generated concept placeholders, not final photography. Run `npm run placeholders` to regenerate them. Replace each cover/gallery SVG or update the paths in `gl/config.js` and the route components when final image assets are ready.

The provided project did not contain Thekiso's final logo or licensed Groutpix Flow font. The interface currently uses a text wordmark and a slab-serif system fallback. Add final brand assets only after they are supplied/licensed. The contact email and Behance/Vimeo links are placeholders and should be verified; update `app/contact/page.js` before launch.

## Engine click integration

`gl/scene.js` accepts an optional `onCardClick` callback in `createCarousel`. It calls the callback only on a pointer-up that qualifies as a click (within the existing click slop), then runs the original focus animation. `components/Carousel.jsx` maps the clicked carousel index to `PROJECTS[index]` and routes to `/work/[slug]`. The visible project index, active project title, category archive tiles and prev/next controls are also real links.

No forced desktop viewport script is used; mobile keeps its real device viewport.

## Original engine and licenses

The Dither Blur engine source and its license/credit files are retained. See `LICENSE`, `CREDITS.md`, and the upstream project README for engine attribution and third-party asset notices. The original third-party demo photos were removed from the root public directory because they are not cleared for reuse. The nested `viscose/` project remains included as it was in the supplied repo.
