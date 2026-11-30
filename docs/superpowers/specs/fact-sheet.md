# Fact sheet — Sarvesh Rane portfolio

Date: 2026-11-27 · Task 2 (fact sheet + voice + real-copy draft, no invented).
Source of truth: `src/data.ts`, `src/config.ts`, `src/pages/index.astro`, `src/components/*`, `src/layouts/Layout.astro`, `public/`.
**Rule: nothing invented.** No number, quote, logo, customer, price, address, phone, hours, or endpoint appears here unless it is in the source. Fields with no real value are marked *empty* and their section shrinks or is left out.

---

## 1. What it is / who it is for

- **What it is:** the personal portfolio of **Sarvesh Rane**, a backend engineer. Single page; kind `service`; `data-type="service"`, `site-kind="other"`.
- **Name (h1, verbatim):** `Sarvesh Rane`.
- **What (verbatim, preserved string):** `Backend engineer in Navi Mumbai`.
- **Role (verbatim, Jio):** `Software Engineer I — Backend`. Hero line, real: `I write Node.js and PostgreSQL at Jio.`
- **Employer (verbatim):** `Jio Platforms Ltd.` (day job at **Jio**; `SITE_DESCRIPTION` "Day job at Jio"; JSON-LD `worksFor` Jio Platforms Ltd., url https://www.jio.com).
- **Location (verbatim):** `Navi Mumbai, Maharashtra · Full-time`; `Navi Mumbai, IST`; JSON-LD `Navi Mumbai, Maharashtra, India`; `geo.region IN-MH`, `geo.placename Navi Mumbai, Maharashtra, India`. Timezone `Asia/Kolkata`, `IST`.
- **For whom:** engineers/hiring decision-makers reviewing backend work and contacting Sarvesh; **who is wrong for it:** *empty* (no "not for" statement in source; none invented).
- **What they do today instead / pain / enemy:** *empty* (no brief-given pain; none invented).
- **Title / meta (verbatim, `src/config.ts`):**
  - `SITE_TITLE`: `Sarvesh Rane — Backend Engineer | Node.js, Go, Distributed Systems`
  - `SITE_DESCRIPTION`: `I'm Sarvesh — a backend engineer who loves building things that handle serious traffic without breaking a sweat. Day job at Jio, side projects in Go, and always chasing the next interesting problem.`
  - `SITE_NAME`: `Sarvesh.dev`
  - `og:image.alt` / `og:image:alt`: `Sarvesh Rane — Backend Engineer | Node.js, Go, Distributed Systems`; `og-card.png` 1200×630.
  - `meta keywords`: `backend engineer, Node.js, Go, distributed systems, Kafka, Redis, PostgreSQL, Kubernetes, RBAC, OpenTelemetry`
  - `meta author`: `Sarvesh Rane`. `lang="en"`. `og:locale en_US`.
- **Wordmark (nav, verbatim):** `sarvesh.dev` rendered as `sarvesh` + `.` + `dev`, `aria-label="Home"`, href `/`. Real string from `SITE_NAME` `Sarvesh.dev`.

## 2. The offer / main action

- **Service offered:** backend engineering; personal work shown; open to backend roles (real line, Footer: `I’m also open to backend roles.`); hireable contact. No paid product, no price, no package, no booking.
- **One main action (verbatim target, real):** `mailto:sarveshrane2000.dev@gmail.com`. Real address `sarveshrane2000.dev@gmail.com` (Gmail social `Gmail`, `socialLinks` icon `gmail`). **No contact form wired; no form invented. No `.example`.** No phone. No address/street. No hours.
- **Main-action wording (one wording, kit verb+object):** `Email me`. Real secondary (not main): `GitHub`, `Read the source`, `Try it live`, `View GitHub`, `Route a connection`, `Trace the stages`, `Source excerpt`.
- **Footer (close) also exposes the same real `mailto:`** printing real address `sarveshrane2000.dev@gmail.com` linked to `mailto:sarveshrane2000.dev@gmail.com`; footer heading `Contact`. **About** lists real social `Gmail` → same `mailto:`. No separate invented contact; no `.example`; no second main action. (Footer close reconciliation is also Task 7; Task 2 reconciles wording only.)
- **One main action** = real `mailto:sarveshrane2000.dev@gmail.com`.

## 3. Real proper nouns (only names in source)

- People: **Sarvesh Rane** (only person named).
- Company: **Jio Platforms Ltd.** / **Jio**; **Smt. Kashibai Navale College of Engineering** (2019–2023; JSON-LD says Pune); **B.E. E&TC (Hons. Data Science)**.
- Products/projects: **RelayBox**, **Loadbalancer (L4)**, **Vartalap**, **Budgeter**, **Pastebin Lite**, **Bookmarks Lite**.
- Tools/tech (real, in `skills` / `stack` / `experience.stack` / project `stack`): **Node.js (Express)**, **Express**, **JavaScript (ES6+)**, **TypeScript**, **PostgreSQL**, **MySQL**, **Redis**, **MongoDB**, **Go**, **Go (Standard Library)**, **Python**, **SQL**, **Docker**, **Kubernetes**, **Azure DevOps**, **Apache Kafka**, **Nginx**, **CI/CD**, **ELK Stack**, **Grafana**, **Prometheus**, **OpenTelemetry**, **JWT**, **RBAC / ABAC**, **Google OAuth**, **Supabase**, **Supabase Realtime**, **Pusher**, **React**, **Next.js**, **Django**, **Vercel**, **TCP**, **UDP**, **Git**. (No invented tool.)
- External services named in source: **Vercel**, **Render** (`onrender.com` live link), **Cloudflare Pages** ("Built on Cloudflare Pages"), **Cloudflare Web Analytics**, **Google Fonts** (Geist, Geist Mono), **Google OAuth**.
- **Socials (real links, `socialLinks`):**
  - GitHub `https://github.com/s4rvessh04` (username `s4rvessh04`)
  - LinkedIn `https://linkedin.com/in/sarvesh-rane-80452522a`
  - Instagram `https://www.instagram.com/sarve.ssh_/`
  - Twitter/X `https://twitter.com/sarvessh_/` (`@sarvessh_`, `twitter:creator`, `twitter:site`)
  - Gmail `mailto:sarveshrane2000.dev@gmail.com`
  - `rel="me"`, `rel="noopener noreferrer me"`, `target="_blank"`. **`.socials` adds nothing not listed.**
- **Per-project real links** (see §4). `githubUsername = s4rvessh04`.
- **No customers, no logos (of customers), no testimonials, no quotes, no awards beyond "Jio recognised my work with a Star Performer award."** Star Performer award is the only award named.

## 4. Real numbers / facts (exact wording; one wording; keep exactly)

Preserved + source-exact figures. Keep exactly; never round up; never inflate.

- `Backend engineer in Navi Mumbai`; `Navi Mumbai, IST`; `Navi Mumbai, Maharashtra · Full-time`.
- Career start `2023-12-05`; period `Dec 2023 — Present`; experience length computed at build: `<n> years, <m> months in backend engineering` (label `Experience`); `2+ years` in `professionalSummary`.
- **Jio highlights (verbatim, `experience[0].highlights`):**
  1. `I replaced a two-day email approval chain with a Node.js service. Approvals now take two hours, and more than 5,000 people across India use it.`
  2. `I designed the regional access rules using roles and attributes. We’ve recorded zero access violations since launch.`
  3. `My Redis-backed engine handles more than 10,000 transactions a day at sub-second latency.` → preserved substring `10,000 transactions a day`.
  4. `I led backend development for a facility assessment platform used by more than 10,000 people across Jio properties.`
  5. `A few targeted database indexes brought some of our slowest queries down from seconds to milliseconds.`
  6. `Jio recognised my work with a Star Performer award.`
- **Education (verbatim):** `B.E. E&TC (Hons. Data Science), Smt. Kashibai Navale College of Engineering, 2019–2023. CGPA 8.69 / 10.`
- **RelayBox (real; featured):** transactional outbox in **Go**; at-least-once delivery; idempotency; `At 200 requests a second, processing took about 15 µs` → preserved `15 µs`; `I haven’t seen it drop an event.` Steps `Queue` / `Claim` / `Publish`. stack `Go, Apache Kafka, PostgreSQL, Redis, Docker, Prometheus`. github `…/s4rvessh04/RelayBox`. image `/projects/relaybox.svg`.
- **Loadbalancer (L4) (real; featured):** TCP proxy in Go; round robin; `1,000 concurrent connections for ten minutes`; `1,185 requests a second without an error` → preserved `1,185`. Steps `Listen` (port `8080`) / `Select` / `Forward`. stack `Go (Standard Library), TCP, UDP`. github `…/s4rvessh04/loadbalancer-l4`. image `/projects/loadbalancer.svg`. Real ports in `RoutingBench`: listener `:8080`, backends `8081`, `8082`. `L4`, `TCP / round robin`.
- **Vartalap (real):** `under 10 ms`; **Next.js + TypeScript**; **Pusher**; **Redis** chat history; Google-OAuth session check (`Validate`); Steps `Validate`/`Notify`/`Store`. stack `Next.js, Pusher, Redis, TypeScript`. github `…/vartalap-nextjs`. live `https://vartalap-nextjs.vercel.app/`. `/projects/vartalap.svg`.
- **Budgeter (real):** expense tracker; **React** dashboard + **Django** API; one **Docker** command; Steps `Enter`/`Validate`/`Record`. stack `React, Django, PostgreSQL, Docker`. github `…/Budgeter_v2`. live `https://budgeter-v2-1.onrender.com`. `/projects/budgeter.svg`.
- **Pastebin Lite (real):** syntax highlighting; choose expiry; share link; **PostgreSQL**; **Vercel** edge; short ID; optional lifetime; optional view limits; expired/exhausted → `404`. Steps `Create`/`Store`/`Read`. stack `Next.js, PostgreSQL, TypeScript`. github `…/pastebin-lite`. live `https://pastebin-lite-six-virid.vercel.app`. `/projects/pastebin-lite.svg`.
- **Bookmarks Lite (real):** cross-device sync, no refresh; **Google OAuth**; **Supabase Row Level Security**; **Supabase Realtime**; `PostgreSQL`. Steps `Sign in`/`Save`/`Sync`. stack `Next.js, PostgreSQL, Google OAuth, TypeScript`. github `…/bookmarks-lite`. live `https://bookmarks-lite.vercel.app`. `/projects/bookmarks-lite.svg`.
- **Featured pair:** `projects.slice(0, 2)` = RelayBox + Loadbalancer (L4), both Go. Real line `The stories, code, and diagrams behind two of my Go projects.`
- **Code excerpts (real, verbatim):**
  - `internal/store/postgres.go`: `FROM outbox_events`, `WHERE status = 'PENDING'`, `ORDER BY created_at ASC`, `LIMIT $1`, `FOR UPDATE SKIP LOCKED`.
  - `internal/balancer/roundrobin.go`: `idx := (start + i) % n`, `backend := r.backends[idx]`, `if backend.IsAlive() {`, `return backend`, `}`.
- **professionalSummary (verbatim, `src/data.ts`, not trimmed, not edited):**
  > I've spent the last 2+ years building the kind of backend systems that thousands of people rely on every day — approval workflows, security models, execution engines. The stuff that needs to work at 3 AM on a Saturday and can't afford to be flaky.
  >
  > Outside of work, I write Go to scratch the systems itch. I've built a load balancer from scratch and a Kafka outbox service, mostly to understand how these things actually work under the hood. When I'm not at the terminal, I'm probably traveling somewhere or losing myself at an EDM festival.
- **Section labels (preserved, verbatim, hidden `data-section-label`, not visible eyebrow):** `// 01 — selected work`, `// 02 — experience`, `// 03 — stack`, `// 04 — about`. Section ids `work-section`, `experience-section`, `skills-section`, `about-section`, `hero-section`, `contact`-area `cta-band`; `id="route-connection"`, `id="main-content"`.
- **Hooks (preserved):** `project-row`, `project-index`, `skill-card`, `cta-band`, `footer-link`, `hero-section`, `no-js`→`js`, `no typing-text`, `profile.webp`, `og-card.png`, `favicon.svg`.

## 5. Limits / admissions (one, only if real)

- Kit asks for one admission/limit. **Only real ones available:** *empty* unless phrased from real source. Real fragments not framed as a limit: `I haven’t seen it drop an event.` (RelayBox); `zero access violations since launch` (Jio); no testimonials; no price; no phone; no address; no hours. **No invented flaw.** (Existing copy carries no explicit limit line; none added.)

## 6. Assets (real, kept; nothing invented)

- `public/profile.webp` (1159×1160, alt `Sarvesh Rane`, in **About** `#about-section`, lazy; **not** in hero). Real person photo; cannot visually verify (cannot read images); no caption fact invented.
- `public/og-card.png` 1200×630 PNG; `public/favicon.svg`; `public/robots.txt`.
- Project SVGs (`public/projects/*.svg`, incl. `-dark` variants; only the real per-project image is referenced): `relaybox.svg`, `loadbalancer.svg`, `vartalap.svg`, `budgeter.svg`, `pastebin-lite.svg`, `bookmarks-lite.svg`. `ArchitectureFigure` uses real `image` + real `steps`; `RoutingBench` real inline SVG.
- `public/fonts/bricolage-name.ttf` + `bricolage-OFL.txt`. Fonts Geist / Geist Mono via Google Fonts. Kit `public/assets/**` read-only.
- `ArchitectureFigure` `alt` template `${title} architecture, from ${labels joined}.`; `aria-label` `Trace the stages of ${title}`; buttons real `step.label`. `RoutingBench` real `title` `My Layer 4 load balancer`, real `desc`, real `noscript`.
- **No kit stand-ins; no invented pictures; no customer logos; no placeholder; no `data-assumed`.**

## 7. What may be assumed

- **Nothing.** No `data-assumed`. No invented price/hour/date/place. No phone. No street. No hours. No `.example`. No `[NEED]`. "What user must supply: nothing."

## 8. Empty fields (section shrinks; left out; nothing invented)

Pricing; trial; risk-reversal; response-time promise; testimonials; quotes; ratings; customer counts; customers/logos; press; FAQ (no FAQ in source); phone; street/address; hours; imprint/register; privacy/terms pages (no real pages); newsletter; contact form; not-for; pain/enemy statement; a "limit" line; kit photos/stand-ins; credits line (no kit photos used); "Product names and logos are trademarks" not added.

---

# Voice card (not printed on the page)

```
Voice: technical-dry (copy-registers.md 2) · kind service · register chosen; model default (register 0) out
Pairs: exact, not cold; sure, not loud; dry only in the empty state
Person: first person singular "I" for the work (existing voice preserved); "you" for what the reader gets; subject in feature lines is the thing (Node.js, PostgreSQL, Go, the project name); no "we" (one person)
Sentences: sentence case; mostly 8 to 16 words; one long one a section where it explains; plain declaratives; verb-led steps; fragments ok in lists; no exclamation; no em-dash pile-ups
Sentence case: yes; buttons verb + object (1 to 5 words); real proper nouns verbatim; no invented capitalised concepts
Hard facts: real numbers in sentences with unit (15 µs, 1,185 requests a second, 10,000 transactions a day, 5,000 people, two hours, 8.69 / 10, 2019–2023, 2023-12-05, Dec 2023 — Present, under 10 ms, 1,000 concurrent connections, ten minutes, 200 requests a second, seconds to milliseconds); ≤1 hard real fact on the first screen; nothing invented
One hard fact on first screen: `Backend engineer in Navi Mumbai` (place); h1 names person + what (`Sarvesh Rane`, `Backend engineer in Navi Mumbai`)
Buttons: one main action `Email me` → mailto:sarveshrane2000.dev@gmail.com, same wording everywhere; secondary verb+object real (`Read the source`, `Try it live`, `View GitHub`, `GitHub`, `Route a connection`); ≤2 in hero; ≤10 distinct labels/page
Headings: a noun that names a thing; 1 to 6 words; h2 first; no bare command; no question; no two-fragment X.Y.; preserved `// 01..04` hidden labels; keep `Sarvesh Rane` h1
Proper nouns over categories: Jio, Jio Platforms Ltd., Node.js, PostgreSQL, Go, Kafka, Redis, TypeScript, Next.js, React, Django, Docker, Kubernetes, RelayBox, Loadbalancer (L4), Vartalap, Budgeter, Pastebin Lite, Bookmarks Lite, Sarvesh.dev, Navi Mumbai, IST
Humour: none; no pun on the name; no sign-off in footer; no slogan in hero; no exclamation; no metaphor
Never: virtue words about self (honest, calm, quiet, actually, simply, robust, powerful…); slop (seamless, effortless, cutting-edge, leverage, unlock, elevate, supercharge, reimagine, next-generation, world-class, best-in-class, game-changing, holistic, synergy, bespoke, unparalleled…); invented proof/numbers/customers/quotes/logos/prices; kit stand-ins; `.example`; placeholders; caption under visual; model default voice
Limit/admission: none invented; only real (e.g. `I haven’t seen it drop an event.`, `zero access violations since launch`, no testimonials); one if used, said plainly
```

## Facts preserved verbatim vs re-drafted

- **Preserved verbatim (facts + required hooks + strings):** everything in §2–§6; `src/data.ts` content (incl. `professionalSummary`, project `description`s, `steps`, `stack`, `experience`, `skills`, `socialLinks`); `src/config.ts`; `h1` `Sarvesh Rane`; `Backend engineer in Navi Mumbai`; `1,185`; `15 µs`; `10,000 transactions a day`; `profile.webp`; `og-card.png`; `favicon.svg`; section ids + `// 01..04`; `route-connection`; `Email me` mailto; Cloudflare single beacon; `CLOUDFLARE_ANALYTICS_TOKEN` (value not recorded here). **`src/data.ts` not modified. `src/config.ts` not modified.**
- **Re-drafted wording only (no fact change), Task 2:** hero secondary trimmed to ≤2 actions (kept `Email me` + real `GitHub`); main action one wording `Email me` (nav `Contact`→`Email me`); footer heading `Write to me`→`Contact`. No data.ts/config.ts edit; no invented fact.
