# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fully redesign Sarvesh Rane's Astro single-page portfolio with the **design-taste-frontend** kit — one-section-per-screen, equal edges, kit system + dealt palette/type/hero/structure, real hover motion — **inventing nothing**, keeping all real facts/links/assets/wiring, and `pnpm test` green.

**Architecture:** Keep Astro 5 + Tailwind 4 + `src/data.ts`/`config.ts` + existing components + real content. Copy kit `assets`→`public/assets` (read-only). Replace hallmark `Signal` styling in `src/styles/global.css` with kit `system.css` + `layout.css` + `motion` + a dealt `:root`, keeping a thin layer for real embedded diagrams. Rebuild hero + sections + nav + footer per kit service plan while preserving test-required hooks/IDs/strings. Rebuild `tests/build-output.test.mjs` **openly** (Path 2, user-approved) to assert the new palette/artifacts instead of Signal. Verify with kit checkers + `pnpm test`; report honestly (no image input; no visual screenshot read; no invented facts; no stand-ins).

**Tech Stack:** Astro 5, Tailwind CSS 4, Node 26 + pnpm, headless Chromium for kit checkers. Kit: design-taste-frontend `assets/system.css` + `system.js` + `layout/layout.css` + `layout/layout.js` + `motion/motion.css` + kit `assets`. 

**Spec:** `docs/superpowers/specs/2026-11-27-portfolio-redesign-design.md`. **Conflict resolution recorded:** user named `/design-taste-frontend`, approach A, "keep it real", "remove hallmark things", "keep assets", "nothing invented", **Path 2**. Kit no-second-accent/no-violet; `CLAUDE.md` + `pnpm test` kept; superpowers no-edit-tests → satisfied by **explicit Path-2 approval** + open reporting. **Cannot read images**; no visual verification claimed. **Nothing invented; existing assets only; no kit stand-ins.**

## Global Constraints

- **Kind**: `service`; `data-type="service"`; `site-kind="other"`; not tech/dark. No effects/WebGL/scenes/print; no purple→blue; **no violet**; no second accent; 90–95% neutral; one accent; `--p-action`-style kit tokens; no gradient over photos; no scrim; no captions under visuals; no placeholder; no invented `#`; real links.
- **Real content only**: no invented facts, numbers, quotes, testimonials, logos, customers, prices, address, phone, hours, endpoints; no `data-assumed`; no kit stand-ins; existing wording preserved; trim slop only. **Main action = real `mailto:sarveshrane2000.dev@gmail.com`, one wording, nothing invented; no contact form.**
- **Preserve**: real `h1` `Sarvesh Rane`; string `Backend engineer in Navi Mumbai`; `hero-section` (no `<img>`, no `id="route-connection"` in hero); `work-section` + `id="route-connection"` + `1,185` + `15 µs`; `experience-section` + `10,000 transactions a day`; `about-section` + `/profile.webp`; `// 01 — selected work`, `// 02 — experience`, `// 03 — stack`, `// 04 — about`; `project-row`, `project-index`, `skill-card`, `cta-band`, `footer-link`; `profile.webp` + `og-card.png`(1200×630) + `favicon.svg`; no `typing-text`. (Adapt to kit while keeping these; only re-point Signal-color tests under Path 2.)
- **Wiring**: keep IDs/links/anchors/mailto; **Cloudflare Web Analytics** exactly one production beacon; `CLOUDFLARE_ANALYTICS_TOKEN`; no GTM/GA/Partytown; no anime.js; client JS < 20 KB; no extra deps; no kit edits; don't edit tests **except** openly under Path 2; don't fabricate green; **`pnpm test` green; `pnpm build`; `pnpm dev`.**
- **A11y/motion**: skip link first; focus ring instant; ≥4.5 text / ≥3 UI contrast; no pure `#000`; `hyphens`; heading order; named controls; 44px; reduced-motion; no-JS; `overflow-x: clip`; `no-js`→`js`; one hero entrance + hover; reduced-motion off.
- **Type/layout**: kit `start.mjs` output; ≤2 families; not Inter/Roboto/Open Sans/Lato/Montserrat/Poppins/Space Grotesk/Plus Jakarta Sans/system; body ≥16; 13px labels; one `.wrap` (`min(100%-2*gut,1280px)`); 12-col; ≤2 left lines; hero one screen; section 1/2 screens; top-aligned; h2 first; `minmax(0,1fr)`; `overflow-wrap`; `min-width:0`; nothing `transition:all`; animate `transform`/`opacity`.
- **Process**: don't start until user execution choice after review; use `pnpm`. **Can't read images / can't visually verify; report.**

## Review Focus

1. **No invented fact/asset/stand-in** — anything shown must come from `src/data.ts`, existing `public/`, or kit-*non-content* system files; invented proof/wording fails. (Add test asserting key real strings + no stand-in markers.)
2. **`pnpm test` stays green honestly** — only openly-updated Signal→new-palette asserts change; hooks/IDs/strings preserved; never green by weakening. (Re-run; report diff.)
3. **No second accent / violet / gradient** + one accent + no-second-accent under new palette. (grep + kit checker.)
4. **Hero fold + no-JS + reduced-motion** intact; `hero-section` no-img + h1 + string preserved. (`check`, test, build.)
5. **Real contact only** — `mailto:sarveshrane2000.dev@gmail.com`, no invented `.example`, no phantom form/success, nothing invented. (grep + copy-lint.)
6. **Kit + house rules intact** — kit files unedited; `CLAUDE.md` + `pnpm test` + `pnpm build` + Cloudflare single beacon + no new trackers; no captions; no eyebrow (keep `data-section-label` hidden, not visible). (`git diff`, checkers.)
7. **Can't-see-images honesty** — never claim visual/screenshot verification; no stand-ins; report cannot-check. 
8. **Restraint/real assets** — real `profile.webp`, real project SVGs, real diagrams; no stock; no invented product UI. 

## File Structure

- **Modify**: `src/styles/global.css` (remove hallmark `Signal`; kit `@import`s + kit `:root` + thin diagram layer; keep `.js`/`.reveal`/reduced-motion/no-js; preserve `@tailwind` order; `overflow-x:clip`); `src/pages/index.astro` (re-section + kit markup + preserved hooks); `src/components/{PersonalIntro,Navbar,Navlink,Footer,ArchitectureFigure,RoutingBench}.astro` (kit markup; preserve strings/hooks); `src/layouts/Layout.astro` (kit CSS/JS; metas incl. `theme-color`, `lang`, `data-*`, `no-js`, analytics unchanged); `public/favicon.svg` (recolor new palette); `tests/build-output.test.mjs` (**Path-2** Signal→new-palette updates + still-preserved asserts); `CLAUDE.md` (remove hallmark `Signal` wording; keep repo rules; honest); `docs/...design.md` (mark applied). 
- **Copy (kit, not edit)**: `public/assets/**` from kit `assets/**`. 
- **Keep real**: `src/data.ts`, `src/config.ts`, `public/profile.webp`, `public/og-card.png`, `public/*.svg`, `astro.config.mjs`, analytics, `package.json` (no new deps), `dist` generated.
- **Not touched**: kit files; hallmark `.hallmark/` left but ignored; tests not weakened (Path-2 open only).

## Baseline (run first, non-overlapping)

- `git -C . status --porcelain`; `pnpm install --frozen-lockfile`; `pnpm test` **record current green**; `pnpm build`. Confirm no pre-existing dirty changes owned by user. **Stop if a proposed change would break `CLAUDE.md`, `pnpm test`, or invent content.**

---

### Task 1: Recon + kit copy (setup folded in)

**Files:** read kit `SKILL.md`, `assets/starter.html`, `assets/system.css`, `assets/system.js`, `assets/layout/{layout.css,layout.js,heroes.json}`, `references/{motion,moments,cards,icons,sections-library,copy-registers,copy-moves,copy-tells,photos,gate}.md`, `assets/system.css`. Modify: `src/layouts/Layout.astro`. Copy: `public/assets`.

**Interfaces:** Consumes nothing. Produces kit assets at `public/assets`, kit `data-*`, order of `@import`/links.

- [ ] **Step 1: Baseline** `git status`; `pnpm test` (record); `pnpm build`. 
- [ ] **Step 2: Re-read kit references** (done in planning; re-confirm exact names; if a referenced file fails to load, proceed on known kit + say so).
- [ ] **Step 3: Copy kit** `cp -R <skill>/assets/. public/assets/`; **never edit** under `public/assets`.
- [ ] **Step 4: Wire** in `Layout.astro`: `system.css`, `layout.css`, `motion.css` (+ `backgrounds.css` **not** needed—not tech), `layout.js`, kit `system.js`, **order** kit CSS after `@tailwind`/`@import`, don't move project `@import`; keep `lang`, viewport, `no-js`, `data-*`; `theme-color` from new `--p-bg`. Keep Cloudflare analytics exactly as-is. **No new scripts**; stay <20 KB client JS. 
- [ ] **Step 5: Build** `pnpm build`; **Commit**.

### Task 2: Fact sheet + voice + real-copy draft (no invented)

**Files:** create `docs/superpowers/specs/fact-sheet.md`; modify wording in components/pages only after checking against `src/data.ts`.

- [ ] **Step 1:** Extract **real** facts from `src/data.ts`, `src/config.ts`, existing components, `public/`. 
- [ ] **Step 2:** **Voice card** (technical-dry, exact-not-cold, sentence case, verb+object, real proper nouns, no virtue words/slop/pun; existing voice preserved; service kind). 
- [ ] **Step 3:** Re-draft to kit copy rules **without changing facts**: h1 names person+what; ≤1 hard real fact; headings noun; ≤2 hero actions; consistent main action; merge; no slop; no invented. 
- [ ] **Step 4:** run kit `copy-lint` baseline; **Commit**. *(checker output, not visual.)*

### Task 3: Deal palette + type + structure + moment (never taste)

**Files:** none new except recorded output; modify `global.css` tokens later in Task 4.

- [ ] **Step 1:** `node <skill>/scripts/start.mjs deal --page service` (real trade if known; no invented); **take first**; **no violet** (re-deal if violet); **nothing invented**; record. *(Planning note: `flour-terracotta` + `host`, recorded; re-run in project.)* 
- [ ] **Step 2:** `node <skill>/scripts/start.mjs css --page service --palette <id> --type <id> --radius <sharp|soft> --history .taste-skill/history.json`; **keep printed `:root`**. 
- [ ] **Step 3:** `node <skill>/assets/layout/deal.mjs --type service --has <real photo,ui,...>`; **take it**; re-deal parts needing **no-invented/no-stand-in** material; record. 
- [ ] **Step 4:** `node <skill>/scripts/moments.mjs pick --page service --count 1 --fits ...`; ≤1 service moment; reduced-motion; record. 
- [ ] **Step 5:** mark `node -e ... nav footer close rhythm buttons mark`; service lists; record. **No stand-ins; nothing invented.** **Commit.**

### Task 4: Replace Signal with kit tokens; remove hallmark; reconcile `pnpm test` (Path 2)

**Files:** `src/styles/global.css`; `public/favicon.svg`; `tests/build-output.test.mjs`; `CLAUDE.md`.

- [ ] **Step 1:** Remove hallmark `Signal` stamp + Signal palette; insert kit `:root` + `system.css`; remove hallmark-only rules; keep `.js`/`.reveal`, reduced-motion, `no-js`, `overflow-x:clip`, focus; preserve real-diagram layer (remap its colors to kit tokens; no second accent; nothing invented); **no `#7928ca/#ff0080`, no violet, no gradient-preview.** 
- [ ] **Step 2:** Recolor `favicon.svg` to new palette; keep `og-card.png`, `profile.webp`. 
- [ ] **Step 3 (Path 2, open):** update `tests/build-output.test.mjs` Signal asserts → new palette + artifacts + `theme-color`; **keep** wiring/hooks/string tests; add no-violet/no-stand-in/nothing-invented; **say why**; never weaken. 
- [ ] **Step 4:** update `CLAUDE.md` remove hallmark `Signal`; keep `pnpm test` + no-second-accent/no-violet + repo rules; honest can't-see-images. 
- [ ] **Step 5:** `pnpm test`. **Commit.**

### Task 5: Nav + hero

**Files:** `src/components/{Navbar,Navlink,PersonalIntro}.astro`; `src/pages/index.astro`; `src/layouts/Layout.astro`.

- [ ] **Step 1:** kit fixed opaque nav, real wordmark, real anchors, real main action; preserved. 
- [ ] **Step 2:** kit dealt hero adapted; **`hero-section`; `<h1>Sarvesh Rane</h1>`; `Backend engineer in Navi Mumbai`; no `<img>`; no `route-connection` in hero**; one hard real fact; main action + optional real secondary; inside first screen; one entrance; reduced-motion; no-JS; **nothing invented; no stand-in; real `profile.webp` not in hero**. 
- [ ] **Step 3:** `check --stage...` kit layout check + `pnpm test`. **Commit.**

### Task 6: Rebuild sections (service; real; no invented; preserve hooks)

**Files:** `src/pages/index.astro`; `src/components/ArchitectureFigure.astro`, `RoutingBench.astro`, `Footer.astro`.

- [ ] **Step 1:** rebuild to kit service order; one idea/screen; equal edges; real pictures only; merge short; no two picture-less neighbors; no captions; no hidden eyebrow visible. 
- [ ] **Step 2:** preserve `work-section`, `experience-section`, `skills-section`, `about-section`, `route-connection`, `1,185`, `15 µs`, `10,000 transactions a day`, `profile.webp`, `project-row`, `project-index`, `skill-card`, `// 01..04`, real content/links; keep real `ArchitectureFigure`/`RoutingBench`. 
- [ ] **Step 3:** no invented proof; real only; reduced-motion; no-JS; **Commit.**

### Task 7: Footer + close

**Files:** `src/components/Footer.astro`.

- [ ] **Step 1:** kit `footer.closing`; dealt close; preserved `cta-band`, `footer-link`; real contact + real socials; one main-action wording; real legal row; **no invented**; credits only if real kit-licensed used (none); preserved `// 04 — about`. **Commit.**

### Task 8: Copy-lint + kit checks + `pnpm test`

- [ ] `copy-lint`, `consistency`, `check`, `gate`, `shoot` (but **not visually inspect**; report cannot-check), `perf`, `icons`, `copy-voice`, `pnpm test`, `pnpm build`. Fix FAIL; waive only with reason; **never edit kit**; **never weaken tests**; **no fabricated pass**; `GATE:` line; report cannot-check + no-stand-ins + nothing-invented. 

### Task 9: Verify + honest report

- [ ] grep no `#7928ca/#ff0080`, no violet, no `transition:all`, no `mailto:.example`, no `.example`, no `[NEED]`, no placeholder; `git diff` kit unedited; single beacon; `pnpm test` green; report `GATE`, what changed, Path-2 test diffs + why, **no visual verification**, nothing invented, no stand-ins, what user must supply (nothing), cannot-check. 

---

## Self-Review

- **Spec coverage**: approach A; service; keep real; remove hallmark (Path2); kit + dealt + copy + moment + checks + pnpm test + `CLAUDE.md`; conflict resolved. *(Tasks 1–9.)* 
- **Nothing invented / no stand-ins** throughout. **No images read.** **No kit edits.** **No test gaming** (Path-2 open only). 
- **Honest limits**: cannot visually verify; cannot-check list; `ship` not claimed. 

## Execution Handoff

Saved. **User execution choice pending.** (Brainstorming said after approval invoke writing-plans only; execution method is yours.)

**Plan complete and saved to `docs/superpowers/plans/2026-11-27-portfolio-redesign.md`. Please review the plan. Does it capture what you want?**

No execution method has been supplied. Choose:

- **Subagent-driven** — fresh subagent per task + fresh reviewer before next + whole-branch review. Most thorough; more context. **Recommended**, because this touches tokens + a test + preserved-wiring across components + kit machinery + can't-see-images honesty, and a mistake would ship a broken `pnpm test`. → superpowers:subagent-driven-development
- **Native** — I implement tasks myself in this session; one fresh reviewer at end. Cheapest/fastest. → superpowers:executing-plans
