# 003 — Tighten anchor and drawer motion

- **Status** Implemented
- **Commit** `1413e3f` with the current worktree edits
- **Severity** MEDIUM
- **Category** Responsiveness and rendering cost
- **Estimated scope** Three files

## Problem

`src/styles/global.css:482` applies smooth scrolling to the whole document. The accent underline at line 962 runs for 220 ms after the active section changes. The mobile drawer also animates a full-screen `background` for 300 ms at line 320 while the drawer translates. Its anchor handler in `src/components/Navbar.astro:346` can start both closing and scrolling together. The observer at line 388 uses percentage root margins, which are relative to width and can put the reading line at the wrong height in portrait view.

```css
html { scroll-behavior: smooth; }
.drawer-overlay {
  background: transparent;
  transition: background 300ms var(--ease-out);
}
```

[IntersectionObserver root margin specification](https://www.w3.org/TR/intersection-observer/#dom-intersectionobserver-rootmargin)

## Target and conventions

Use native instant navigation for long jumps, skip links and keyboard. Preserve browser-native smooth scroll for a plain pointer click with a destination within **one viewport** on the same page. Use a **160 ms** opacity transition for the backdrop with `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`. Use **200 ms** each way for the drawer with its existing `cubic-bezier(0.32, 0.72, 0, 1)`. Keep active-state color immediate and shorten the active underline to **120 ms** with `--ease-out`.

## Steps

1. In `src/styles/global.css`, replace global smooth scrolling with a scoped `html[data-smooth-anchor]` selector inside the existing motion preference query. Keep the existing fixed-header scroll offset.
2. In `src/layouts/Layout.astro`, add an Astro-bundled click listener for plain primary-pointer activations of same-page fragment links, excluding the skip link and drawer links. Decode the fragment safely and enable the scroll attribute before the native click default only when the target is within `window.innerHeight` of its destination adjusted for scroll padding. Remove the attribute on the next animation frame. Do not prevent the browser's default hash navigation. Check short-jump behavior in both engines and keep native instant behavior if the attribute is absent or reduced motion is enabled.
3. In `src/styles/global.css`, make the overlay a static `background: rgba(0, 0, 0, 0.32)` with closed `opacity: 0` and `.menu-open .drawer-overlay { opacity: 1; }`. Transition opacity for 160 ms. Preserve the current pointer-events behavior and set the outer drawer to the same 200 ms slide in both directions. Disable slide and backdrop transitions for reduced motion to avoid delaying the drawer's visibility change.
4. In `src/components/Navbar.astro`, delete inline backdrop background writes, keep pointer events, body scroll locking, and focus return. For a link jumping from the mobile drawer, request immediate close and let the anchor handle navigation natively.
5. In the section observer in `src/components/Navbar.astro`, replace the percent margins with pixel margins that form a one-pixel band starting at `Math.round(window.innerHeight * 0.25)`. Recreate the observer on viewport resize and disconnect the previous observer. Update the reading line from the same value. In `src/styles/global.css`, set the underline transition duration to 120 ms.

## Boundaries

Preserve anchor URLs, history, focus trapping and focus return. Keep the existing drawer design and fixed navigation.

## Verification

Run `pnpm test` and `pnpm preview`. In Firefox and Chromium, try short and long pointer jumps, Tab and Enter, Skip to content, Back to top, and browser Back. Verify the fixed header leaves the target unobscured. On a portrait viewport, verify the active link changes at the intended line before and after rotating the viewport. Record the menu opening and closing in DevTools. Confirm opacity and translation are the only animated backdrop and drawer properties. Check rapid reopening and reduced-motion behavior.
