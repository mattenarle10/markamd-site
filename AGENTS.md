# marka.md Site Notes

## build and verify

- Use Bun for dependency updates and keep `package.json` and `bun.lock` in sync. Use Node 24 from `.nvmrc` for local checks.
- Run `bunx astro check` and `bun run build` after meaningful source changes. Use `bun run preview` to check the built site.
- Use Conventional Commits matching repo history, e.g. `fix(landing): update homepage repo stats`.

## homepage and references

- Keep the homepage stats strip GitHub-only: stars, forks, downloads.
- Do not add Product Hunt/PH back to visible stats.
- Use "downloads" for GitHub release asset counts, not "installs".
- Keep the copy casual, direct, and close to Matt's voice.
- Homepage references live in `src/lib/home-content.ts`. Verify that an external page identifies this app and points to the official project or package before adding it.

## search and release data

- Keep canonical URLs and the generated sitemap in sync. Use paths without a trailing slash, except for the homepage. Keep the Search Console verification file and the legacy `/sitemap.xml` URL working.
- Keep app structured data on the homepage. When changing SEO, inspect the built HTML and sitemap in `dist/`.
- Release and stats data are fetched from GitHub at build time. Preserve the release-page fallback for unavailable downloads.
