# markamd-site

The website and docs for [**marka.md**](https://github.com/mattenarle10/markamd), a free, local-first Markdown editor for macOS, Windows, and Linux. Write with live preview and bundle notes to share with AI.

[Visit the site](https://markamd.vercel.app) · [Read the docs](https://markamd.vercel.app/docs) · [Download from GitHub](https://github.com/mattenarle10/markamd/releases/latest)

## app listings

- [winstall](https://winstall.app/apps/mattenarle10.markamd) and the [WinGet manifests](https://github.com/microsoft/winget-pkgs/tree/master/manifests/m/mattenarle10/markamd) for the Windows package.
- [AlternativeTo](https://alternativeto.net/software/marka-md/about/) and [AppsXi](https://appsxi.com/apps/marka-md) for app details.
- [Made with React.js](https://madewithreactjs.com/markamd) for the project showcase.

## stack

- **Astro 7** builds the site to static HTML.
- **tailwind v4** utility classes via `@tailwindcss/vite`
- **GSAP and ScrollTrigger** animate the homepage chapters and product preview.
- **lenis** smooth scroll, fed into GSAP via `motion.ts`
- **astro-icon** with `@iconify-json/lucide` + `@iconify-json/simple-icons` (apple + github marks)
- **Vercel Analytics and Speed Insights** for site traffic and performance.
- **Bun** for dependency management. Use Node 24 (`.nvmrc`) or Node 22.23.4 and newer.

## scripts

```sh
bun install
bun dev                # local dev server at http://localhost:4321
bun run build          # static build to ./dist
bun preview            # serve the production build locally
bunx astro check       # type-check .astro + .ts files
```

## architecture notes

- **Releases and stats** come from the GitHub API at build time in `src/lib/version.ts`. Download links fall back to the GitHub release page when the API is unavailable.
- **Homepage references** live in `src/lib/home-content.ts`. The homepage shows them alongside GitHub stars, forks, and release-asset downloads.
- See the desktop repo’s [release checklist](https://github.com/mattenarle10/markamd/blob/main/docs/release-checklist.md) for the post-release site refresh.
- **alias drift:** vercel doesn't always auto-alias `markamd.vercel.app` to the latest deploy on the betterbacolods scope. if the site shows a stale version after a rebuild, run `bunx vercel alias set <new-deploy-url> markamd.vercel.app`.
- **reduced-motion** guards: every scroll-driven script in `src/scripts/` checks `prefers-reduced-motion` before binding gsap timelines.
- **structure:**
  - `src/pages/index.astro` — homepage and app metadata
  - `src/components/home/HorizontalStory.astro` — homepage chapters and download links
  - `src/pages/privacy.astro` — privacy disclosure
  - `src/components/icons/` — wrapped iconify components
  - `src/layouts/Layout.astro` — shared metadata and analytics
  - `src/scripts/` — download menu, scroll animations, and other browser interactions
  - `src/styles/global.css` — design tokens and base styles

## seo / analytics

- Preserve the Search Console verification file at `public/google634cdc7488eb03f9.html`.
- `public/robots.txt` points crawlers to Astro’s generated `/sitemap-index.xml`. The older `/sitemap.xml` still points to the same sitemap entries.
- `src/layouts/Layout.astro` renders each page’s canonical URL and social metadata. Social cards use `public/social-card.png` (1200 × 630).
- `src/pages/index.astro` renders the homepage’s `WebSite` and `SoftwareApplication` structured data.

## license

mit · matt enarle ([@mattenarle10](https://github.com/mattenarle10))
