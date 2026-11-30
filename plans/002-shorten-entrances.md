# 002 — Shorten the hero and heading entrances

- **Status** Implemented
- **Commit** `1413e3f` with the current worktree edits
- **Severity** MEDIUM
- **Category** Duration and performance
- **Estimated scope** Three files

## Problem

`src/components/PersonalIntro.astro:62` runs the hero text and image on separate timelines. The last group finishes at 720 ms and the image at 760 ms. `src/styles/global.css:489` starts section headings at 25% opacity and 22 px below their normal position only after the observer in `src/layouts/Layout.astro:147` adds the class. A heading already visible at that moment can briefly dim and move backwards.

```css
.identity > * { animation: arrive 540ms var(--ease-out) backwards; }
.profile-links { animation-delay: 180ms; }
.portrait { animation: frame-in 760ms var(--ease-out) backwards; }
.js .reveal.revealed {
  animation: section-arrive 620ms var(--ease-out);
}
```

## Target and conventions

Use the existing `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` and `prefers-reduced-motion: no-preference`. The introductory text group moves up **8 px** and fades from **0.8** to **1** over **240 ms**. Its links stay at full opacity. Keep the portrait frame stationary and fade its image from **0.8** to **1** over **240 ms**, with a **40 ms** delay so the sequence finishes at **280 ms**. A section heading moves up **8 px** from **0.8** opacity over **200 ms**, once.

## Steps

1. In `src/components/PersonalIntro.astro`, group the role, name and introduction for the one 240 ms transform and opacity animation. Give the image an opacity-only entrance and remove the previous clip-path animation and individual delays. Keep the image sizing and portrait hover behavior.
2. In `src/layouts/Layout.astro`, only register below-the-fold headings for the entrance observer. Use an IntersectionObserver bottom root margin of `48px` to start before the heading is on screen. If an entry is already visible when the callback runs, show it settled. Unobserve after the first entrance opportunity. Keep markup readable without JavaScript and skip registration for reduced motion.
3. In `src/styles/global.css`, update `section-arrive` with the new values. Keep heading and hero animations scoped to motion-enabled visitors.

## Boundaries

Keep the existing olive palette, responsive image pipeline, keyboard focus styling and About heading's separately authored word highlight. Keep the routing diagram's explanatory animation.

## Verification

Run `pnpm test` and `pnpm preview`. Load the top of the page and deep-link to `/#experience-section` in Firefox and Chromium. At 10% animation speed, watch for a heading painting at full opacity and then dimming. Open the page with reduced motion and with JavaScript disabled. Check that the portrait and text remain visible, the hero links respond immediately, and the first screen settles within 280 ms of animation start.
