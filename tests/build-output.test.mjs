import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";

const html = await readFile("dist/index.html", "utf8");
const pkg = JSON.parse(await readFile("package.json", "utf8"));

test("analytics: Cloudflare Pages owns the beacon and the homepage loads one GA4 tag", async () => {
	assert.doesNotMatch(html, /data-cf-beacon|static\.cloudflareinsights\.com\/beacon\.min\.js/);
	assert.equal((html.match(/googletagmanager\.com\/gtag\/js/g) ?? []).length, 1);
	assert.match(html, /location.hostname === hostname/);
	assert.match(html, /measurementId = "G-[A-Z0-9]+"/);
	assert.doesNotMatch(html, /GTM-[A-Z0-9]+|googletagmanager\.com\/ns\.html/);

	for (const path of ["404.html", "hero-lab/index.html"]) {
		const page = await readFile("dist/" + path, "utf8");
		assert.doesNotMatch(page, /data-cf-beacon|googletagmanager\.com\/gtag\/js/);
	}
});

test("analytics: Partytown is not a dependency", () => {
	assert.equal("@astrojs/partytown" in (pkg.dependencies ?? {}), false);
});

test("seo: canonical, social metadata and sitemap agree on the homepage URL", async () => {
	const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
	assert.equal(canonical, "https://sarveshrane.pages.dev/");
	assert.ok(html.includes('<meta property="og:url" content="' + canonical + '"'));
	assert.ok(html.includes('<meta name="twitter:image" content="' + canonical + 'og-card.png"'));
	assert.match(html, /<title>Sarvesh Rane \| Backend Engineer at Jio<\/title>/);
	assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);

	const robots = await readFile("dist/robots.txt", "utf8");
	const sitemapIndex = await readFile("dist/sitemap-index.xml", "utf8");
	const sitemap = await readFile("dist/sitemap-0.xml", "utf8");
	assert.ok(robots.includes("Sitemap: " + canonical + "sitemap-index.xml"));
	assert.ok(sitemapIndex.includes("<loc>" + canonical + "sitemap-0.xml</loc>"));
	assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]), [canonical]);
});

test("seo: homepage profile identifies Sarvesh and links to a generated portrait", async () => {
	const data = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
	assert.ok(data);
	const graph = JSON.parse(data)["@graph"];
	const site = graph.find((entry) => entry["@type"] === "WebSite");
	const profile = graph.find((entry) => entry["@type"] === "ProfilePage");
	assert.equal(profile.isPartOf["@id"], site["@id"]);
	assert.equal(profile.url, site.url);
	assert.equal(profile.mainEntity["@type"], "Person");
	assert.equal(profile.mainEntity.name, "Sarvesh Rane");
	assert.equal(profile.mainEntity.worksFor.name, "Jio Platforms Ltd.");
	const portrait = new URL(profile.mainEntity.image);
	assert.equal(portrait.origin, new URL(profile.url).origin);
	assert.ok((await stat("dist" + portrait.pathname)).isFile());
});

test("seo: experimental pages and bundled demos carry noindex directives", async () => {
	for (const path of ["404.html", "hero-lab/index.html"]) {
		const page = await readFile("dist/" + path, "utf8");
		assert.match(page, /<meta name="robots" content="noindex"/);
		assert.doesNotMatch(page, /rel="canonical"|application\/ld\+json/);
	}

	const headers = await readFile("dist/_headers", "utf8");
	assert.match(headers, /^\/assets\/\*\s+X-Robots-Tag: noindex$/m);
});

test("assets: Astro generates responsive WebP portraits for the first screen", async () => {
	const portrait = html.match(/<img\b[^>]*alt="Sarvesh Rane"[^>]*>/)?.[0];
	assert.ok(portrait);
	assert.match(portrait, /src="\/_astro\/profile[^"]+\.webp"/);
	assert.match(portrait, /fetchpriority="high"/);
	assert.match(portrait, /loading="eager"/);
	assert.match(portrait, /sizes="[^"]+"/);

	const candidates = portrait.match(/srcset="([^"]+)"/)?.[1].split(",") ?? [];
	assert.ok(candidates.length > 1);
	for (const candidate of candidates) {
		const [url] = candidate.trim().split(/\s+/);
		assert.match(url, /^\/_astro\/profile[^"]+\.webp$/);
		assert.ok((await stat("dist" + url)).isFile());
	}
});

test("assets: og-card is a 1200x630 PNG", async () => {
	const og = await readFile("public/og-card.png");
	assert.equal(og.subarray(1, 4).toString("ascii"), "PNG");
	assert.equal(og.readUInt32BE(16), 1200);
	assert.equal(og.readUInt32BE(20), 630);
});

test("assets: favicon uses the Signal palette", async () => {
	const favicon = await readFile("public/favicon.svg", "utf8");
	assert.match(favicon, /#0a0906/i);
	assert.match(favicon, /#bbc78b/i);
});

test("tokens: Signal palette is defined", async () => {
	const css = await readFile("src/styles/global.css", "utf8");
	assert.match(css, /--canvas:\s*#0a0906/i);
	assert.match(css, /--accent:\s*#bbc78b/i);
	assert.match(css, /--accent:\s*#596637/i);
});

test("tokens: the old rainbow identity is gone", async () => {
	const css = await readFile("src/styles/global.css", "utf8");
	assert.doesNotMatch(css, /#7928ca|#ff0080|--gradient-preview-start/);
});

test("motion: reduced motion and no-js are handled", async () => {
	const css = await readFile("src/styles/global.css", "utf8");
	assert.match(css, /prefers-reduced-motion:\s*reduce/);
	assert.match(css, /\.js \.reveal/);
});

test("layout: no-js fallback is present", () => {
	assert.match(html, /<html[^>]+class="no-js"/);
	assert.match(html, /classList\.replace\(\s*["']no-js["']\s*,\s*["']js["']\s*\)/);
});

test("layout: theme-color matches Signal", () => {
	assert.match(html, /name="theme-color" content="#0a0906"/);
	assert.match(html, /name="theme-color" content="#f5f1e8"/);
});

test("portfolio: the introduction identifies Sarvesh alongside his portrait", () => {
	const intro = html.match(/<section id="hero-section"[^>]*>([\s\S]*?)<\/section>/)?.[1];
	assert.ok(intro);
	assert.match(intro, /<h1[^>]*>Sarvesh Rane<\/h1>/);
	assert.match(intro, /Backend engineer in Navi Mumbai/);
	assert.match(intro, /src="\/_astro\/profile[^"]+\.webp"/);
	assert.doesNotMatch(intro, /id="route-connection"/);
});

test("portfolio: projects and experience retain the demo and engineering results", () => {
	const work = html.match(/<section id="work-section"[^>]*>([\s\S]*?)<\/section>/)?.[1];
	assert.ok(work?.includes('id="route-connection"'));
	assert.ok(work.includes("1,185") && work.includes("15 µs"));
	const experience = html.match(/<section id="experience-section"[^>]*>([\s\S]*?)<\/section>/)?.[1];
	assert.ok(experience?.includes("10,000 transactions a day"));
});

test("hero: the old typing loop is gone", () => {
	assert.doesNotMatch(html, /typing-text/);
});

test("motion: anime.js is gone and client JS stays small", async () => {
	assert.equal("animejs" in (pkg.dependencies ?? {}), false);
	const files = await readdir("dist/_astro");
	let bytes = 0;
	for (const file of files.filter((f) => f.endsWith(".js"))) {
		bytes += (await stat(`dist/_astro/${file}`)).size;
	}
	assert.ok(bytes < 20_000, `client JS is ${bytes} bytes`);
});

test("sections: numbered Signal labels are present", () => {
	assert.ok(html.includes("// 01 — selected work"));
	assert.ok(html.includes("// 02 — experience"));
	assert.ok(html.includes("// 03 — stack"));
});

test("sections: project and skill hooks are present", () => {
	assert.match(html, /project-row/);
	assert.match(html, /project-index/);
	assert.match(html, /skill-card/);
});

test("about and footer: Signal hooks are present", () => {
	assert.ok(html.includes("// 04 — about"));
	assert.match(html, /class="cta-band/);
	assert.match(html, /class="footer-link/);
});
