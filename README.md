# ResearchXplore

ResearchXplore is a React + Vite publishing platform by OpenThink. The app uses hash-based routing, which makes it straightforward to deploy on static hosting providers.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production-ready files are generated in `dist/`.

## Hosting notes

- The app uses `#/` routes, so it works well on static hosting without server-side route rewrites.
- Site metadata is configured in [`index.html`](/Users/mpavan/Desktop/OpenThink/index.html) and updated per route in [`src/utils/seo.js`](/Users/mpavan/Desktop/OpenThink/src/utils/seo.js).
- Static hosting assets such as `robots.txt`, `site.webmanifest`, and the site logo live in `public/`.

## Preview the production build

```bash
npm run preview
```
