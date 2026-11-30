# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands
- Dev server: `pnpm dev`
- Build: `pnpm build`
- Preview build: `pnpm preview`
- Tests: `pnpm test` (builds, then runs `node --test tests/*.test.mjs`)

## Architecture & Structure
- **Framework**: Astro 5.x with Tailwind CSS 4.x (via Vite plugin)
- **Styling**: Signal design tokens and primitives in `src/styles/global.css` — near-black/paper canvas, one phosphor accent (`#b8ff3d` dark, `#3d6b00` light). Do not add a second accent or rainbow gradients.
- **Components**: Astro components in `src/components/`
- **Layouts**: Base layout in `src/layouts/Layout.astro`
- **Pages**: Single page application style with `src/pages/index.astro`
- **Data Layer**: Static configuration and content managed in `src/config.ts` and `src/data.ts`
- **Integrations**:
  - `@astrojs/sitemap` for SEO

## Analytics
- Cloudflare Pages injects the Web Analytics beacon at the edge. Keep Web Analytics enabled in the production Pages project's Metrics settings and let it own the beacon.
- The static homepage loads one GA4 tag on the hostname configured by Astro's `site`. The portfolio's measurement ID lives in `src/config.ts` and can be overridden at build time with `PUBLIC_GA_MEASUREMENT_ID`. Use the direct Google tag integration.

## Deployment
- Cloudflare Pages Git integration is the only deploy path. Pushing the branch triggers the build.
- Build settings: command `pnpm build`, output directory `dist`, `NODE_VERSION=22`, `PNPM_VERSION=11`.
- There is no GitHub Actions deploy workflow. Do not add one.

## Verification
- `pnpm test` is the automated gate: it builds the site and checks analytics, assets, tokens, layout, hero, and section hooks in `dist/index.html`.
- Manual QA before shipping: both themes, `prefers-reduced-motion: reduce`, JavaScript disabled, and 390 px width with no horizontal scroll.
