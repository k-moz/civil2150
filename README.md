# Kasra Moazen — CIVL 2150 e-Portfolio

CAD drawing portfolio for CIVL 2150 Civil Engineering Graphics (York University, Fall 2026).
Built with React, Vite, Tailwind CSS and Lucide icons; deployed to GitHub Pages.

## Editing content

Everything you'll normally change is in `src/data/`:

- `site.js` — name, program, course, intro text
- `drawings.js` — every drawing: sheet number, title, caption, image path
- `navigation.js` — header/footer links

To add a drawing, put the PNG in `public/drawings/` and set `image: "drawings/<file>.png"`
on its entry in `drawings.js` (see `public/drawings/README.md`).

## Commands

```bash
npm install      # once
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Structure

```
src/
  components/   Layout, Header, Footer, PageHeader, SectionHeading, TitleBlock,
                DrawingGallery, DrawingSheet, DrawingPlaceholder, Lightbox
  pages/        Home, Labs, MiniProject, NotFound
  data/         site.js, drawings.js, navigation.js
  lib/          assetUrl.js
public/drawings/  exported drawing images
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it
to GitHub Pages. Routing uses hash URLs (`/#/labs`) so every page works on Pages without
server configuration.
