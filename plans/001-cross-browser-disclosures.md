# 001 — Make disclosures responsive across browsers

- **Status** Implemented
- **Commit** `1413e3f` with the current worktree edits
- **Severity** HIGH
- **Category** Browser compatibility, duration, interruptibility
- **Estimated scope** Two files

## Problem

The archive, source excerpts and routing demo are native disclosures in `src/pages/index.astro:65,76,88`. The matching styles in `src/styles/global.css:964` replay the body entrance on open. The size transition at line 974 depends on an intrinsic-size feature that Firefox lacks. Firefox jumps directly to the new layout and then fades the content. Chromium runs height and content translation at the same time.

```css
.archive-entry[open] > .archive-body,
.source-details[open] > :not(summary) {
  animation: disclosure-arrive 400ms var(--ease-out);
}

@supports (interpolate-size: allow-keywords) and selector(::details-content) {
  /* Inside this rule, opening transitions use 440ms and closing uses 290ms. */
}
```

[Mozilla's implementation issue](https://bugzilla.mozilla.org/show_bug.cgi?id=1945962)

## Target and conventions

Animate the measured outer height over **220 ms on open** and **180 ms on close** with the existing `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` from `src/styles/global.css:79`. Keep the summary still and the body fully opaque. Reversal starts at the current visible height. Native disclosure semantics provide the no-JavaScript fallback. Keyboard, assistive-technology activation and reduced motion settle immediately.

## Steps

1. In `src/pages/index.astro`, place the non-summary contents of each featured source excerpt and the routing demo in a direct `div.disclosure-body`. Add `disclosure-body` to the existing archive body. When measuring, prevent margin collapse across the wrapper with `display: flow-root` for the new wrappers. Keep the existing archive body grid.
2. Add a bundled Astro script in the same page. For each relevant details element, keep its current `Animation` and intended open state. On an unmodified pointer click on its direct summary, capture the current rendered height before cancelling any pending animation. Prevent the default toggle. For opening, set `open` before measuring. For closing, leave `open` while animating and make the body inert immediately. Move focus to the summary with `preventScroll` if it is still inside the closing body.
3. Use border-box height. The closed height is the summary's layout height plus the details element's block padding and borders. The open height adds the body's layout height. Animate those pixel values with `element.animate()` on the details element, using `overflow: clip` only while it runs. Clear the transient height and overflow when the current animation settles. A completed close removes `open` and clears inert. On a rapid toggle, use the intended state to reverse and ignore callbacks from superseded animations.
4. For keyboard, a click with `detail === 0`, missing animation support, and reduced motion, leave idle toggles native. If a pointer animation is already running, cancel it and synchronously commit the newly requested state. Listen for a change to reduced motion during a running transition and settle immediately. Clean up temporary state after resize or on completion so open content can grow freely.
5. In `src/styles/global.css`, remove the two old disclosure animations and the intrinsic-size gate. Keep the existing plus/minus treatment. If needed, set an animation-state attribute to make the plus/minus reflect the intended state immediately and put its transition inside the same pointer-motion path so keyboard and reduced motion stay immediate.

## Boundaries

Keep the existing artwork, controls, and content. Use native browser APIs and the existing Astro build.

## Verification

Run `pnpm test` and `pnpm preview`. In actual Firefox and Chromium, open and close all three kinds of disclosure with mouse and touch. Use slow playback to verify that neighboring rows move continuously and the summary stays still. Reverse twice mid-flight and confirm the body and icon settle consistently. Tab into an open panel, close it, and verify focus and all temporary styles clear. Test reduced motion, JavaScript disabled, and opening the diagram on a narrow viewport. During a performance recording, check that layout work is contained to a single disclosure without a per-frame JavaScript measurement loop.
