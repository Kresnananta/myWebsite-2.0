# Portfolio — Astro 7 + Svelte 5 + Tailwind CSS v4

Minimal, dark-only portfolio built with Astro, Svelte 5 islands, Tailwind CSS v4, and Vite.

## Editing Your Content

- **Profile, Links, Stack & Experience**: edit [`src/data/site.ts`](src/data/site.ts)
- **Project Case Studies**: add or edit Markdown files in [`src/content/projects/`](src/content/projects/) (validated by [`src/content.config.ts`](src/content.config.ts))
- **Site Domain**: update `site` in [`astro.config.mjs`](astro.config.mjs)

## Local Development

```sh
pnpm install
pnpm dev
```

For background dev server management (per `AGENTS.md`):

```sh
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

Production build & preview:

```sh
pnpm build
pnpm preview
```

## Deploying to GitHub Pages (Custom Domain)

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) for automated deployment to GitHub Pages.

1. Update `site` in [`astro.config.mjs`](astro.config.mjs) to match your custom domain (e.g. `https://yourdomain.com`).
2. In your GitHub repository, open **Settings → Pages**:
   - Set **Source** to **GitHub Actions**.
   - Under **Custom domain**, enter your domain (or add a `public/CNAME` file containing your domain) and enable **Enforce HTTPS**.
3. Push to `main` to trigger the build and deploy workflow.
