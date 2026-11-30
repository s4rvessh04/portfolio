# Portfolio

My minimalist portfolio website made with Astro 🚀

## Commands

```bash
pnpm dev       # dev server
pnpm build     # production build to dist/
pnpm preview   # preview the build
pnpm test      # build + node:test checks
```

Deployed with Cloudflare Pages Git integration (`pnpm build`, output `dist`).
Cloudflare Pages injects the Web Analytics beacon when Web Analytics is enabled for the project. The production homepage also sends Google Analytics 4 events to the measurement ID in `src/config.ts`. Set `PUBLIC_GA_MEASUREMENT_ID` at build time to use a different web stream.
