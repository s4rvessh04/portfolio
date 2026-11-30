# Portfolio redesign — design doc

Date: 2026-11-27 · Status: **user answers recorded; awaiting final doc approval** · Project: `01_Projects/portfolio`
Skill driving this redesign: **design-taste-frontend** (user-invoked; takes precedence for design). Superpowers brainstorming gate applies: nothing is built until this doc is approved.

**User answers (this conversation):** approach **A** chosen; on my 4 questions: **1. "keep it real"** → main action is real, nothing invented; **2. "Yes, go ahead remove the hallmark things"** → clear to replace hallmark `Signal` styling + hallmark stamp + related house-rule language; **3. "Yes, keep the assets"** → keep existing real assets; **4. "Nothing is invented use the existing ones"** → **no invented facts/assets AND no kit stand-ins**; only existing project content. The superpowers builder-check subagent was **cancelled** before returning; its suggestions were not received.

## Intent and why

Redesign Sarvesh Rane's single-page portfolio so it reads as a professional, hireable backend engineer, not a template — better rhythm, equal edges, real visuals, one clear action — **without inventing a single fact and without breaking any existing wiring, tests, or repo rules.** The site currently works but carries an older custom "Signal" system; the user asked for a full redesign with design-taste-frontend (approach A).

**Kind** (design-taste-frontend): **service**; `site-kind="other"`, `data-type="service"`. Not `software`/`tech` — no dark pages, no effects, no shaders, no scenes, no purple/violet, no invented proof. (Current page is a hallmark "Signal" build; that is replaced only where this doc says.)

## What exists today (real, kept unless noted)

- **Stack**: Astro 5 + Tailwind CSS 4 (`@tailwindcss/vite`); single page `src/pages/index.astro`; components `PersonalIntro`, `Footer`, `ArchitectureFigure`, `RoutingBench`, etc.; layout `src/layouts/Layout.astro`; content in `src/data.ts`, `src/config.ts`; styles `src/styles/global.css`.
- **Content (real, verbatim source)**: name **Sarvesh Rane**; role **backend engineer**; employer **Jio** (role "Software Engineer I — Backend", period + location + highlights from `experience`); location **Navi Mumbai, IST**; education **B.E. E&TC (Hons. Data Science), Smt. Kashibai Navale College of Engineering, 2019–2023, CGPA 8.69/10**; career start `2023-12-05` (experience length computed); `professionalSummary`; `skills`; projects from `projects` — **RelayBox**, **Loadbalancer (L4)**, plus more, each with `description`, `stack`, `github`, optional `live`; real links (**GitHub `s4rvessh04`, LinkedIn, Instagram, Twitter/X, `mailto:sarveshrane2000.dev@gmail.com`**, per-project source/live); real project assets `relaybox.svg`, `loadbalancer.svg`, `vartalap.svg`, `budgeter.svg`, `pastebin-lite.svg`, `bookmarks-lite.svg`, `profile.webp`, `profile` photo; real code excerpts; real architecture diagrams (`ArchitectureFigure`, `RoutingBench`); titles/meta; **Cloudflare Web Analytics** (single beacon, production only, `CLOUDFLARE_ANALYTICS_TOKEN`); `@astrojs/sitemap`.
- **Real numbers** already on page (not to inflate): e.g. RelayBox metrics, loadbalancer figures, CGPA, dates, career length — keep exactly, one wording. **No invented metrics, testimonials, logos, quotes, awards, customers.**
- **Existing repo rules** (must not break): `CLAUDE.md`; `pnpm test` = build + `node --test tests/*.test.mjs`, checking **analytics, assets, tokens, layout, hero, section hooks** in `dist/index.html`; Cloudflare Pages only deploy; no extra trackers; no GitHub Actions; `NODE_VERSION=22`, `PNPM_VERSION=11`; build with `pnpm build`; no empty pictures; reduced-motion; no-JS visible; 390px no horizontal scroll; both themes QA.

## Goals

1. One professional, made-not-generated layout: **one section per screen**, **equal left/right edges**, one `.wrap`, one grid, one type scale, one button pair, one radius, one card, one link look (kit `system.css` + `system.js` + dealt layout; light **service** pages are not dark; no dark sections except a possible single brand/`dark-band`, matching `service` rhythm; no effects).
2. **Hero alone on first screen**, h1 names who + what, one hard fact (e.g. real role/employer/experience length — no invented number), one main action inside the fold at every width; real photograph (`profile.webp`) or real project visual; no scrim/gradient over photos; nothing of the next section shows.
3. **Main action**, one wording everywhere (nav, hero, close, footer): **user says "keep it real"** → real existing contact, nothing invented; real `mailto:sarveshrane2000.dev@gmail.com`; kit `.example` stand-in **not** used; no form invented; no new fact. Wording reconciled with existing ("Write to me"/"Contact"), kit verb+object, `pnpm test`, one wording. Secondary actions stay verb+object: **Read the source**, **Try it live** (real links). No contact form added (none wired).
4. **Real work shown**, not described: project screenshots/diagrams real, no captions under visuals, real tool icons for tools actually used, nothing invented.
5. Keep **accessibility**: skip link, focus ring, contrast (≥4.5 text / 3 UI; no pure black/white neutrals assumption; ≥3:1 accent on ground; accent label ≥4.5:1), heading order, named controls, 44px targets, reduced-motion, no-JS.
6. Keep **content and wiring** byte-for-byte where possible; restyle + re-section, don't rewrite facts.

## Non-goals / anti-goals

- **Not** inventing content, numbers, quotes, testimonials, logos, customers, prices, address/street, phone, hours, endpoints.
- **Not** adding a second accent, violet/lavender, rainbow, gradients over photos, purple→blue, dark theme redesign beyond what `service` allows, shader/WebGL/scene/moment (service = hover + one hero entrance + optional single dealt moment only if it fits; see "Moments"), extra fonts, extra analytics, new pages routes.
- **Not** editing kit files; kit copied to `public/assets`, referenced read-only.
- **Not** building inside product repos / not changing deploy.
- Failure = breaking `pnpm test`, hallmark/a11y floors, inventing a fact, or shipping a section/page unfinished.

## Constraints

- **Cannot read images** in this environment. Cannot visually inspect screenshots. Will rely on the kit's **headless-Chromium checkers** (`copy-lint`, `consistency`, `check`, `gate`, `shoot`, `perf`, `icons`, `copy-lint`) — Node 26 + `/usr/bin/chromium` present — and report their **text** output honestly; **not** claim visual screenshot review. `CHROME_PATH`/profile under project. Own-eyes checks are listed as not performed.
- **House rules preserved**: `CLAUDE.md`; `pnpm test`; `pnpm build`; kit appended after `@tailwind`/`@import`; project token names reused; no kit edits; no breaking generated `dist` checks; real analytics token untouched; no secrets added; `.example` not used since real contacts exist.
- **Toolchain**: Node ≥22 (have 26), Chromium (have), `pnpm`. Builder reads kit `assets/starter.html`, `assets/system.css`, `assets/system.js`, `assets/layout/*`, `references/motion.md`, `references/moments.md`, `references/cards.md`, `references/icons.md`, `references/sections-library.md`, `references/copy-registers.md`, `references/copy-moves.md`, `references/copy-tells.md`, `references/photos.md`, `references/gate.md` before building; **copies kit** `assets`→`public/assets`.
- **No image input** → no reliance on kit theme pictures; no visual verification claims.

## Skill conflicts (resolved)

- User named **`/design-taste-frontend`** (this run) after earlier **`/hallmark`**. **Latest user instruction wins → design-taste-frontend governs.** Hallmark stays loaded but is not the driving skill; nothing in hallmark overrides user instruction or `CLAUDE.md`. Hallmark's "redesign" verb is **not** requested; this is a design-taste redesign. **Superpowers brainstorming + writing-plans still apply as process** (design-taste doesn't replace them).
- The repo's **hallmark `Signal` stamp + one-phosphor-accent house rule** in `CLAUDE.md` describe the *current* system; this redesign (user-requested) replaces styling, but **no second accent / no violet / no gradient** still holds (both skills + `CLAUDE.md` agree), one accent max, 90–95% neutral, real logos keep own colors. If keeping `pnpm test`'s token checks requires it, preserve token *names* while restyling (see builder notes).
- Copy rules that assume a business/place (street/district, hours, prices, `.example` email, no-print-email) **do not override facts given here**: print real given contacts exactly; no invented ones; no place-only fields.
- Kit's `data-*`, class names, metas, nav/footer/moment mechanics come from kit; **wiring/links/IDs preserved**; checkers re-run; nothing renamed that `pnpm test` asserts. Where kit says "no captions" and existing content has real captions/labels, existing real content is kept unless it's a *caption under a visual* (then removed per kit) — real text inside cards is fine.

## Approaches (considered)

**A. Full redesign, design-taste-frontend method (CHOSEN).** Keep every real word/figure/link/image/wiring; rebuild page as one-section-per-screen + equal edges + kit system + dealt palette/pairing/hero/section-structure + copy cleaned + checkers + `pnpm test`. *Trade-off:* largest change, longest, touches many files; needs the can't-see-images caveat. But it's exactly what was asked. *(user picked A.)*

**B. Restyle only.** Keep structure + copy + components; swap palette/type via dealt `start.mjs` on existing tokens; run checks. *Trade-off:* smaller/safer; doesn't rebuild rhythm/photography; not a full design-taste redesign. *(considered, not chosen.)*

**C. Hallmark `redesign`.** Use hallmark redesign verb instead. *Trade-off:* hallmark keeps structure, material half only; conflicts with explicit `/design-taste-frontend`. *(considered, not chosen; latest instruction wins.)*

## Structure (service plan; adjust to real content; dealt parts filled by builder, never invented)

Kind line + deal line on plan; **nothing invented**. Screens (1 or 2, real height). Voice (builder sets register; existing voice preserved): plain, technical-dry, factual; sentence case; verb+object buttons; **one admission/limit if real**; real proper nouns; no virtue words, no slop, no invented device. Copy-first: fact sheet from real content; re-read aloud; copy-lint. **No fact twice; no caption under visuals; no `aria` regressions; no placeholder.**

Service order baseline (only sections with real material; short blocks merged; ~one idea/screen; ~<900 words/page; ~34 words/screen target, not a hard invented cap):

1. **nav** — fixed opaque bar, `.wrap`, wordmark + real name, 4–6 one-word anchors, main action button. Dealt nav (`nav-mega|nav-split|nav-centre`). No invented links.
2. **hero** — dealt hero (service; `photo`/`split`/`editorial`/`statement`/`centred`… per dealt `--has`; **not** `triptych` without real pieces; no invented art); h1 name+role; sub-line 15–30w; one hard real fact; main action + optional secondary; real `profile.webp` or real project visual; ends inside first screen. Hero entrance once; reduced-motion off. **No docked strip for service.**
3. **selected work / projects** (real; keep `#work-section`) — real projects, real screenshots/diagrams (no invented UI, no drawn logos), real stack, real source/live links; repeats limited; merged short blocks. Keep `ArchitectureFigure`, `RoutingBench`, real excerpts where real. Renamed section ids kept for tests unless safe.
4. **experience** (real `#experience-section`; keep Jio, dates, location, real highlights/stack; real computed length). 
5. **toolkit** (real `#skills-section`; real `skills`; real tool icons where available; no invented proficiency; real logos own colors).
6. **about** (real `#about-section`; `profile.webp`, real bio `professionalSummary`, real facts; location Navi Mumbai IST; real socials; no invented quote; no caption-under-visual rule applied per kit while keeping real text). 
7. **footer.closing** — dealt close + directory; main action same wording; real legal row (name, year, privacy/terms only if real pages exist or left out; no invented imprint); **one credits line only if photos used from kit need it**; real contact + real socials; no invented links; `#contact` mapping kept if present. Existing `Footer.astro` content preserved where real.

**Moments**: service base = hover layer + hero entrance; **at most one** dealt moment if it fits real content; no effects/scenes; reduced-motion safe. **Photographs**: **existing real project assets only** (`profile.webp`, project SVGs, etc.); **no kit stand-ins, no invented pictures, nothing passed off as the client's**; one grade; no invented product UI; no stock; **no captions under visuals**; credits line only if existing real assets require it (kit-licensed stand-ins are **not** used; user: keep assets + nothing invented). Sections that would need a picture you don't have shrink / merge per kit rather than fill with invented or stand-in art. **Diagrams** real, kept.

## Main action & copy

- **Main action wording**: real contact (existing `mailto:sarveshrane2000.dev@gmail.com`); wording reconciled ("Write to me"/"Contact") + kit + `pnpm test`; **nothing invented**; no `.example`. Secondary verb+objects real. ≤2 in hero; one filled accent per view; nav/hero/close/footer consistent. Hero h1 names person + what; sub-line; one hard real fact. No slogans/exclamation/questions-as-headlines. **"What may be assumed"**: nothing; no `data-assumed`.
- **No contact form** added (none wired; kit stand-in not required since mailto real). No phone. No street. No hours.

## Theming

- Kit `start.mjs` **deal** (`--page service`, `--trade` a fitting trade if real e.g. "software"/"backend"; **no violet**; re-deal if violet; **never hand-pick**); **take first** pairing unless clash with real logo/photos or `hero-lines`; `start.mjs css`; `data-radius` (`soft` default; restraint suggests `sharp` for a technical portfolio — builder's call, recorded); `data-buttons`; `data-mark`; **keep printed `:root`**; one accent; `--p-*` kit tokens; preserve project names + `pnpm test` token checks. No dark/evening grade redesign; no purple→blue; no `data-ground` (tech-only). 
- **Type**: dealt pairing; ≤2 families (+1 outlier); ≤4 files; not Inter/Roboto/Open Sans/Lato/Montserrat/Poppins/Space Grotesk/Plus Jakarta Sans/system; body ≥16; labels 13/500 sentence case; **current `Bricolage Name`, Geist, Geist Mono, `--folio-serif`, hallmark `--deck/--rig` etc.** are existing; builder reconciles to keep `pnpm test` + house rules. (No image-based checks possible.)
- **Can't-see-images**: palette/type choices verified by checker text output, not visual; honestly reported.

## What's left to the builder

- Re-read all kit references + `starter.html`; copy kit; `data-*`; metas/`lang`/title/description/`share.jpg` (`shoot.mjs`; can't visually verify; report); `favicon`; `theme-color`; canonical handling; `.socials` real only.
- Fact sheet + voice card; re-draft copy to kit rules **without changing facts**; `copy-lint`; `copy-registers/moves/tells`.
- **Deal** (`start.mjs deal/css`, `layout deal`, `moments`, nav/footer/close/rhythm/buttons/mark one-liner); record plan lines; build exactly; no invented parts; re-deal only if a part doesn't fit real material.
- Reconcile **token names** with existing `pnpm test` token checks + `CLAUDE.md`; hallmark things removed per user but **`pnpm test` (analytics/assets/tokens/layout/hero/section hooks) still passes**; preserve IDs/links/analytics; **don't edit tests to pass** (fix build; if a check is genuinely wrong, flag it openly per superpowers, don't game it).
- Build sections; merge short; no two picture-less neighbors; real pictures; no captions; no invented proof; one accent; reduced-motion; no-JS; keyboard; 390/320; tablet.
- **Verification**: `copy-lint`, `consistency`, `check`, `gate`, `pnpm test`, `perf`, `icons`, `copy-voice` fresh reader (subagent ok); `GATE:` line first in report; **honest cannot-check list** (no visual screenshot read; no render checks if Chromium/WebGL fail; no visual palette check); **no stand-ins used; nothing invented; nothing for user to supply**; list anything assumed (should be none); don't claim `ship` visually.
- **Process**: after this doc is approved → invoke **writing-plans**; don't start building before.

## Open questions — ANSWERED by user

1. **Main action** — user: **"keep it real"** → real, nothing invented; main action = **real contact** (existing `mailto:sarveshrane2000.dev@gmail.com`); secondary real. Wording finalized reconciled + `pnpm test`.
2. **Conflict clearance** — user: **"Yes, go ahead remove the hallmark things"** → replace hallmark `Signal` styling + stamp + related house-rule language; (kit still no-second-accent/no-violet; `pnpm test` + repo rules kept; don't edit tests to pass).
3. **Photos** — user: **"Yes, keep the assets"** → keep `profile.webp` + real project SVGs/assets; **no kit stand-ins**.
4. **Content** — user: **"Nothing is invented use the existing ones"** → nothing invented; existing facts/wording/assets; trim slop only; no stand-ins; no invented proof.

**Only remaining step**: user approval of **this doc** → then invoke **writing-plans**. (Builder-check subagent was cancelled.)
