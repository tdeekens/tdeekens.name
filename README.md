👋 Hi, my name is **Tobias Deekens**. I'm a **Software Engineer**, retired basketball player, coffee snob an lousy guitar player.

## Development

The site is built with [Astro](https://astro.build) and served from [Bunny](https://bunny.net) (storage + CDN + one edge script).

```sh
pnpm dev            # Astro dev server
pnpm test           # Vitest
pnpm build          # static site (dist/), markdown + chat context, edge bundle (dist-edge/)
pnpm serve:local    # serve dist/ through the edge handler on :4322
pnpm parity snapshot <url> <file> && pnpm parity diff <a> <b>
```

The "Ask about me" chat needs `AI_API_KEY` and `AI_MODEL` (plus `AI_BASE_URL` for a gateway, `AI_PROVIDER=openai-compatible` for non-Anthropic APIs).

## Deployment

Pushes to `main` deploy via `.github/workflows/deploy.yml`: build, upload changed files to Bunny Storage, publish the edge script, purge changed URLs.

- **Bunny:** a storage zone with its pull zone (the static origin), and a standalone edge script with its own pull zone. That pull zone has the custom hostname and **Run script before cache** on. Its **Caching → General → Request Headers** must include `Accept`: Bunny ignores the standard `Vary` header, so without this the HTML and Markdown variants of `/` share one cache key and `Vary: Accept` never reaches clients. A database with the `rate_limits` table holds rate limits (see `edge/rate-limit.ts`).
- **GitHub environment `production`:**
  - Secrets: `BUNNY_API_KEY`, `BUNNY_STORAGE_PASSWORD`.
  - Variables: `BUNNY_STORAGE_ZONE`, `BUNNY_SCRIPT_ID`, `BUNNY_STATIC_PULL_ZONE_ID`, `BUNNY_SITE_PULL_ZONE_ID`, `SITE_URL`.
  - Optional variables:
    - `BUNNY_STORAGE_HOST`: defaults to Frankfurt.
    - `BUNNY_STATIC_HOST`: the static pull zone hostname, for purging by URL.
    - `BUNNY_SITE_EXTRA_HOSTS`: e.g. the edge pull zone's `b-cdn.net` hostname.
- **Edge script env (set in Bunny):** `STATIC_ORIGIN` (the static pull zone URL), `AI_API_KEY`, `AI_MODEL`, `AI_BASE_URL`, `AI_AUTH`, `BUNNY_DATABASE_URL`, `BUNNY_DATABASE_AUTH_TOKEN`. Every host except the one in `SITE_URL` gets `X-Robots-Tag: noindex`.
- **Full purge:** run the workflow manually with `full_purge`, e.g. after changing cache headers in the edge script.
