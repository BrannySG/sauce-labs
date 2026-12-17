# Sauce Games hub

The hub for Sauce Games: experiments using fully agentic workflows. Every game gets its own page with an inline player (with fullscreen), who made it, build stats (tokens used, build time, tools) and a Markdown write-up, "the ramble".

The site is a static Vite + React + TypeScript app styled with Tailwind v4. Games are hosted elsewhere (GitHub Pages, Cloudflare Pages, etc.) and embedded via iframes; this repo is purely the storefront. Pages use hash URLs (`#/game/<id>`) so deep links work on any static host.

## Quick start

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build emits a fully static site to `dist/`. `vite.config.ts` sets `base: "./"` so the output works whether deployed at a domain root (e.g. `labs.saucegames.io`) or under a sub-path (e.g. GitHub project pages).

## Adding a game

1. Add a `GameEntry` to the array in [`src/data/games.ts`](src/data/games.ts):

   ```ts
   {
     id: "my-new-game",                    // also the page URL: #/game/my-new-game
     title: "My New Game",
     creator: "Your Name",
     creatorUrl: "https://…",             // optional
     tagline: "One short, punchy sentence about the game.",
     status: "Prototype",                 // Prototype | Playable (no badge) | Tiny Toy | WIP | Archived
     thumbnail: "/games/my-new-game/thumb.png",
     playUrl: "https://yourname.github.io/my-new-game/",
     orientation: "portrait",             // portrait | landscape | responsive
     aspectRatio: "3 / 2",                // optional CSS aspect-ratio override
     recommendedDevice: "Any",            // optional: Any | Desktop | Mobile
     updatedAt: "2026-12-14",             // optional; newest games sort first

     // Build stats, all optional:
     tokensUsed: 2_400_000,               // shown as "2.4M"
     tokensWithCache: 60_000_000,         // the same plus cache reads
     buildTime: "3 evenings",             // free text
     builtWith: ["Claude Code", "Phaser"],
     controls: "WASD to move, Space to jump",
     sourceUrl: "https://github.com/…",
   }
   ```

   Build stats show on the card and in the game page's side panel whenever they're filled in; the home page also totals `tokensUsed` across all games.

2. Drop a 1200×675 (16:9) thumbnail at `public/games/<id>/thumb.png` (or `.svg`, `.jpg`, `.webp`). It doubles as the preview image on the game page before you press Play. If it's missing, a generated gradient with the game's initials is used.

3. Optional but encouraged: write the ramble. Copy [`src/content/games/_template.md`](src/content/games/_template.md) to `src/content/games/<id>.md` and write whatever you like in Markdown. It appears on the game page under "The ramble".

The player sizes the iframe from the orientation (16:9 for landscape, 9:16 for portrait, fill for responsive). Reach for `aspectRatio` if a game shows empty bands or internal scrollbars. Fullscreen uses the browser's Fullscreen API and falls back to an in-page full-viewport mode where that isn't available (e.g. iPhone Safari).

### Orientation guide

- `portrait` — narrow centered iframe with a phone-shaped 9:16 box. Best for mobile-first games.
- `landscape` — wide 16:9 iframe up to ~1152px wide. Best for desktop arcade-style games.
- `responsive` — fills the available viewport. Best for fluid layouts that handle any size.

## Deployment

### GitHub Pages (active)

This repo deploys to GitHub Pages via the workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Every push to `main` triggers a build and publishes `dist/` to Pages. The live site is:

```
https://brannysg.github.io/sauce-labs/
```

The project lives on a sub-path, so [`vite.config.ts`](vite.config.ts) sets `base` to `/sauce-labs/` for production builds (and for `npm run preview`) while keeping `/` for `npm run dev`. If you fork this repo under a different name, update the `base` value to match `/<your-repo-name>/`.

To enable Pages on a freshly forked repo:

1. In repo Settings -> Pages, set Source to **GitHub Actions**.
2. Push to `main`. The workflow handles the rest.

### Cloudflare Pages (alternative)

Also works out of the box. Connect this repo, set the build command to `npm run build`, set the output directory to `dist`, and change the `base` in [`vite.config.ts`](vite.config.ts) to `/` (since Cloudflare typically serves at the domain root).

## Developer platform (SDK + API + demo game)

Alongside the storefront, this repo now hosts the first pass at a lightweight internal platform so prototypes can have leaderboards and analytics. These live in independent subfolders (each with its own `package.json`) and do **not** affect the storefront build or its GitHub Pages deploy:

- [`sdk/`](sdk/README.md) — the **Sauce SDK**, a tiny browser client (`Sauce.init`, `analytics.*`, `leaderboards.*`). This is what games integrate with.
- [`api/`](api/README.md) — the **Sauce API**, a Cloudflare Worker + D1 backend (leaderboard scores + analytics events). Targets `api.saucegames.io`.
- [`games/clicker-demo/`](games/clicker-demo/README.md) — a minimal **clicker game** that exercises the whole flow and serves as the reference integration.

Run the API (`cd api && npm i && npm run db:local && npm run dev`) then the demo (`cd games/clicker-demo && npm i && npm run dev`) to try it locally. See each folder's README for details.

## Analytics

- **Play counter:** pressing Play on a game page posts to the Sauce API (`api/`, `POST /api/v1/plays`). Totals show on cards and game pages. The private breakdown lives at `#/stats` (not linked anywhere; asks for the API's `ADMIN_TOKEN`).
- **GoatCounter:** set `GOATCOUNTER_CODE` in [`src/lib/analytics.ts`](src/lib/analytics.ts) to turn on privacy-friendly page-view analytics. Each hash route counts as a page, and each Play is also sent as an event.
- Local dev talks to `http://localhost:8787` (`cd api && npm run dev`); override with `VITE_SAUCE_API`.

## Brand

Brand assets live in `public/brand/` and are web-sized exports of the Sauce Games brand pack v1 (controller icon, horizontal logo, social image). Palette: sauce red `#E9321A`, charcoal `#242320`, warm cream `#FDF7E2`. Display font: Fredoka; body: Inter.

## What's deliberately not here

No accounts, ratings, comments or CMS. The game list is edited by hand in `src/data/games.ts` and write-ups are Markdown files in the repo.
