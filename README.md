# portfolio

Source for dev.lastra.us, a live index of my public GitHub projects.

Live: [dev.lastra.us](https://dev.lastra.us)

SvelteKit · Tailwind v4 · Vague · Playfair Display, Spectral and IBM Plex Mono.

## How it works

The page fetches `https://api.github.com/users/slastra/repos` server-side at request time with a 10-minute in-memory cache.

Every repo also has its own server-rendered page at `/projects/<name>`, with its README rendered via `marked` + `isomorphic-dompurify` and code blocks highlighted by [Shiki](https://shiki.style) with a Vague theme built from the Neovim plugin's syntax groups (`src/lib/vague-theme.ts`). READMEs are cached per repo until it is pushed to, or for 30 minutes at most. Relative links and images in a README are rewritten to point back at the repo on GitHub. On the index, a card opens that same page's content in a modal through a shallow navigation, so the URL changes to the project page and Back closes it.

Each project page has its own title, description, canonical URL and JSON-LD (an `ItemPage` with a `BreadcrumbList` and the repo as `SoftwareSourceCode`, authored by the same `Person` the index declares). It also gets a 1200×630 preview image generated at `/projects/<name>/og.png` with [satori](https://github.com/vercel/satori) + resvg. `/sitemap.xml` lists the index and every project page, with screenshots as image entries.

A repo with a `screenshot.*` or `demo.*` (image or video) in `docs/` or at its root gets that as a banner on its card; `docs/` beats the root and `demo` beats `screenshot`. A repo with neither falls back to the first picture its README shows. Detection runs on GraphQL: parallel batches of six repos each read the root and `docs/` trees, README and language bytes, and one more query fetches the contribution calendar for the header's activity strip. Everything shares the repo list's 10-minute cache, served stale-while-revalidate so no request waits on GitHub once the cache is warm. A batch that fails keeps its repos' previous banners and is retried after a minute. GraphQL needs a token, so without `GITHUB_TOKEN` the lookup is skipped and cards render without banners rather than spending the anonymous REST budget on per-repo calls.

## Development

```sh
bun install
bun run dev
```

To build and serve the production server:

```sh
bun run build
bun run start
```

`GITHUB_TOKEN` is optional: a GitHub token with public-repo read scope raises the REST budget from 60 to 5000 requests an hour and turns on the GraphQL lookup above.

## Deploying

Production runs on Dokploy, which builds with Railpack: `railpack.json` pins Bun 1.4.4 and starts the adapter-node server with `bun build/index.js`. A push to `main` deploys.

`nixpacks.toml` is kept for the stopped copy on the old Coolify box, which is the rollback; Railpack ignores it.

## Credits

Color palette by [vague.nvim](https://github.com/vague2k/vague.nvim) (MIT). Vague is dark only, so the light mode is a companion derived from its hues. The accent tokens (`func`, `error`, `warning`, `keyword`, `builtin`, `parameter`, `plus`) are named for the Vague roles they come from.
