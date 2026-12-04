# Implementation Plan & Handoff — `myWebsite_v2.0`

## 1. Confirmed Product & Design Decisions
- **Profile & Positioning**: Full-Stack Developer & AI Engineer (`Kresnananta`, placeholder details centralized in `src/data/site.ts`).
- **Primary Audience**: Recruiters and freelance clients.
- **Language**: English (`<html lang="en">`).
- **Visual Direction**: **Technical Utilitarian / Monochrome Crisp (Dark-Only)** — *no AI slop*:
  - Palette: Obsidian-carbon `#0B0B0C` background, `#121215` surface, `#18181C` hover, `#232328` hairline borders, `#383840` strong borders, `#EDEDEF` primary ink, `#9898A2` muted ink, `#85858F` subtle metadata ink (WCAG AA compliant), `#D4A359` restrained technical amber/brass accent.
  - Typography: `IBM Plex Sans` (400/500/600) + `IBM Plex Mono` (400/500) with `tabular-nums` on indices and dates, loaded via Google Fonts `<link>` in `BaseLayout.astro`.
  - Anti-patterns explicitly avoided: no gradients, no glowing blur orbs, no `#0f172a` slate-900, no pulsing status dots, no typing animations, no skill percentage bars, no fake counters, no emoji spam, no generic AI copy.
- **Scope (v2.0 Concise)**:
  - Single-page main portfolio (`/`) with asymmetrical left-rail section coordinates (`01 / WORK`, `02 / STACK`, `03 / EXPERIENCE`, `04 / CONTACT`).
  - Dynamic case-study pages (`/projects/[id]`) powered by Astro 7 Content Layer (`src/content.config.ts` + `src/content/projects/*.md`).
  - Clean `404` page (`/404`).
  - Selective **Svelte 5 Runes** islands (`client:idle`): only `ProjectFilter.svelte` and `CopyEmail.svelte`.
- **Deployment Target**: GitHub Pages with custom domain (`.github/workflows/deploy.yml`).

---

## 2. Stack & Astro 7 Conventions
- **Astro**: `^7.0.6` (Vite `^8.0.13`)
  - Content Layer config: `src/content.config.ts` using `defineCollection` (`astro:content`), `glob` (`astro/loaders`), and `z` (`astro/zod` / Zod v4 — `z.url()`).
  - Markdown rendering: `render(entry)` from `astro:content` and route param `entry.id` (not `entry.slug`).
- **Svelte**: `^5.56.4` via `@astrojs/svelte ^9.0.1` (Runes: `$props`, `$state`, `$derived`).
- **Tailwind CSS**: `^4.3.2` via `@tailwindcss/vite ^4.3.2` (CSS-first `@theme` tokens in `src/styles/global.css`).
- **TypeScript**: `^6.0.3` (`astro/tsconfigs/strict`).
- **Dev server workflow** (per `AGENTS.md`): `astro dev --background`, managed via `astro dev status`, `astro dev logs`, `astro dev stop`.

---

## 3. Completed Implementation Status

### Done
- **Cleanup & Config**:
  - Removed Astro starter boilerplate (`Welcome.astro`, `astro.svg`, `background.svg`, `Layout.astro`).
  - Updated `astro.config.mjs` (`site: 'https://kresnananta.dev'` placeholder, `prefetch: true`, Svelte integration, Tailwind v4 Vite plugin, Shiki `github-dark-default`).
  - Updated `.vscode/extensions.json`, `public/favicon.svg`, `public/robots.txt`, `README.md`.
  - Added GitHub Pages workflow `.github/workflows/deploy.yml`.
- **Design System**:
  - `src/styles/global.css`: Tailwind v4 `@theme` tokens, dark-only base styles, `:focus-visible`, `prefers-reduced-motion`, and `.prose-technical` Markdown styles.
- **Data & Content Layer**:
  - `src/data/site.ts`: Centralized editable profile, nav, social links, capabilities, and placeholder experience.
  - `src/content.config.ts`: Typed `projects` collection schema.
  - `src/content/projects/`: 3 sample case studies (`citation-rag-engine.md`, `ops-workflow-platform.md`, `llm-eval-runner.md`).
- **Layout, Astro Components, Svelte 5 Islands, Pages**:
  - `src/layouts/BaseLayout.astro`
  - `src/components/astro/`: `Header.astro`, `Footer.astro`, `SectionRail.astro`, `Hero.astro`, `StackSection.astro`, `ExperienceSection.astro`, `ContactSection.astro`
  - `src/components/svelte/`: `CopyEmail.svelte`, `ProjectFilter.svelte`
  - `src/pages/`: `index.astro`, `projects/[id].astro`, `404.astro`

### Verification Already Passed (on Windows)
- `tsc --noEmit`: Passed (0 errors).
- `svelte/compiler` check on `CopyEmail.svelte` and `ProjectFilter.svelte`: Passed (0 warnings).

### Pending Verification (Blocked on Windows, Complete in WSL)
Windows Application Control blocked loading the unsigned Windows native addon `@astrojs/compiler-binding-win32-x64-msvc/astro.win32-x64-msvc.node` (`ERR_DLOPEN_FAILED`).

---

## 4. Next Steps for WSL Agent
1. **Reinstall Linux native bindings** (important when switching from Windows `node_modules` to WSL Linux):
   ```bash
   pnpm install
   ```
2. **Generate Astro types & typecheck**:
   ```bash
   pnpm astro sync
   pnpm exec tsc --noEmit
   ```
3. **Run production build & inspect output**:
   ```bash
   pnpm build
   ```
   Verify `dist/index.html`, `dist/404.html`, and all `dist/projects/*/index.html` are generated cleanly, and confirm `dist/_astro/*.js` payload stays minimal (only Svelte runtime + the 2 islands).
4. **Live smoke test & visual/functional review**:
   - Start dev server (`pnpm exec astro dev --background` per `AGENTS.md`) or `pnpm preview`.
   - Verify HTTP 200 on `/` and `/projects/citation-rag-engine/`, HTTP 404 on `/nonexistent-route`.
   - Verify Svelte 5 islands hydrate cleanly (`ProjectFilter` category filtering + live count, `CopyEmail` clipboard state), responsive layout on desktop & mobile, and visual craft ("no AI slop" dark monochrome aesthetic).
   - Fix any Astro 7 / Svelte 5 / Tailwind v4 build or visual issues discovered.
5. **Optional cleanup**: Once verification passes and the user is ready to ship or fill in real content, `IMPLEMENTATION_PLAN.md` can be removed or updated.
