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

The "Ask about me" chat needs `AI_API_KEY` and `AI_MODEL`. It speaks the Anthropic Messages API, directly or through a gateway that speaks it such as Eden AI: set `AI_BASE_URL` to the gateway and `AI_AUTH=bearer` for bearer-token auth.

## Deployment

Pushes to `main` deploy via `.github/workflows/deploy.yml`: build, upload changed files to Bunny Storage, publish the edge script, purge changed URLs.

- **Bunny:** a storage zone with its pull zone (the static origin), and a standalone edge script with its own pull zone. That pull zone has the custom hostname and **Run script before cache** on. Bunny strips the script's `Vary` header, so an Edge Rule on that pull zone (trigger `*://www.tdeekens.name/*`, Set Response Header `Vary: Accept`) adds it back. Vary Cache stays off: pages are `max-age=0`, and it would force full-site purges. A database with the `rate_limits` table holds rate limits (see `edge/rate-limit.ts`).
- **GitHub environment `production`:**
  - Secrets: `BUNNY_API_KEY`, `BUNNY_STORAGE_PASSWORD`.
  - Variables: `BUNNY_STORAGE_ZONE`, `BUNNY_SCRIPT_ID`, `BUNNY_STATIC_PULL_ZONE_ID`, `BUNNY_SITE_PULL_ZONE_ID`, `SITE_URL`.
  - Optional variables:
    - `BUNNY_STORAGE_HOST`: defaults to Frankfurt.
    - `BUNNY_STATIC_HOST`: the static pull zone hostname, for purging by URL.
    - `BUNNY_SITE_EXTRA_HOSTS`: e.g. the edge pull zone's `b-cdn.net` hostname.
    - `ASSETS_URL`: the static pull zone origin, e.g. `https://tdeekens.b-cdn.net`. Hashed `/_astro/*` files (CSS, JS, fonts) then load from it directly instead of through the edge script, which cuts scripting invocations. Unset, they stay same-origin.
- **Edge script env (set in Bunny):** `STATIC_ORIGIN` (the static pull zone URL), `AI_API_KEY`, `AI_MODEL`, `AI_BASE_URL`, `AI_AUTH`, `BUNNY_DATABASE_URL`, `BUNNY_DATABASE_AUTH_TOKEN`. Every host except the one in `SITE_URL` gets `X-Robots-Tag: noindex`.
- **Full purge:** run the workflow manually with `full_purge`, e.g. after changing cache headers in the edge script.
