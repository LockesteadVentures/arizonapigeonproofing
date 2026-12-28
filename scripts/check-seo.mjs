// Build-time SEO guardrails. Runs against dist/client after `astro build` and exits
// non-zero on any failure, so a bad deploy fails the build instead of shipping.
//
//   node scripts/check-seo.mjs
//
// Checks
//  1. No `[[CLIENT:` placeholder text anywhere in rendered HTML.
//  2. Title <= 65 chars, meta description <= 160 chars, and no two pages share a
//     title or a meta description.
//  3. No em dash (U+2014) or en dash (U+2013) in titles, meta descriptions, or
//     headings (h1-h3) on any page except guide articles, whose headings are
//     authored in markdown and predate this rule. (Body copy written in the
//     2026-11-10 SEO pass was kept dash-free by hand; existing body copy is not
//     rewritten wholesale.)
//  4. No double-encoded `&amp;amp;`.
//  5. Every JSON-LD block parses, and FAQPage schema text equals the visible FAQ text.
//  6. Internal links resolve (page exists, #fragment exists), and no page in the
//     sitemap is an orphan (zero inbound internal links).
//  7. noindex pages (terms, privacy) are absent from the sitemap.
//  8. Every built page has an exact self canonical, an og:image, and exactly one h1.
//  9. Sitemap pages are indexable HTML only: no noindex, no agent markdown or txt.
// 11. Every indexable built page is in the sitemap, og and twitter images
//     exist in dist, and the 404 (which walk() may miss) is noindex, has
//     one h1, links only to real pages, and stays out of the sitemap.
// 12. Agent files (llms.txt, llms-full.txt, agents/*.md) link only to URLs
//     the build actually emitted, so a dead or renamed hardcoded URL cannot
//     ship silently to answer engines.
// 13. No built HTML page or agent file claims unserved pages are built or
//     exist. Tucson Metro is the only live service area; Phoenix Metro and
//     the rest of Arizona have coming soon mentions only, no service pages.
// 14. Guide articles (not the /guides/ index) carry og:type article and
//     article times equal to their Article JSON-LD dates.
// 15. Accessibility announcements and the footer year stay honest: a stars
//     element labels its rating for screen readers, a source link that
//     opens a new tab says so in its aria-label, and the footer copyright
//     year is the current year (rendered dynamically, never hardcoded).
// 16. The icon set stays complete: every page links the ICO fallback, the
//     PNG icon, the apple touch icon, and the SVG icon, and all four icon
//     files ship in dist (SVG-only left Safari and iOS with no icon).
// 18. Every Service JSON-LD block carries a url equal to its page
//     canonical, matching the city page pattern (guard in section 5).
// 17. vercel.json permanently redirects /sitemap.xml to the sitemap index,
//     so tools that guess the conventional sitemap path land on the real
//     sitemap instead of the 404 page.
// 19. The cost estimator carries its own social image (the mesh corner
//     photo object, with dimensions and alt), not the default site hero:
//     it is the cost cluster asset answer engines and social shares pull.
// 20. City service pages carry their on-page photo as the social image
//     object, with dimensions and alt, not the default site hero: the
//     city templates were the last indexable templates on string or
//     default social images.
// 21. Quote form accessibility round 2 stays in place on /quote/ and
//     /contact/: every visible field carries an id with a matching
//     explicit label, and the form status region announces atomically.
// 24. Redirect integrity from the Dec 28, 2026 audit: no vercel.json
//     redirect destination is itself a redirect source (no chains in
//     repo controlled config), every destination resolves to a built
//     page or an emitted file, and no built page links to a redirect
//     source instead of linking the destination directly.
// 22. Heading and landmark hygiene from the Dec 26 audit: footer column
//     titles are labels, not headings (they were h2 on every page, and
//     the only h2s on /quote/); the primary nav carries aria-label
//     "Primary" so it is distinguishable from breadcrumb navs; city
//     cross-link section titles are h2, not h3 under the FAQ h2.
// 10. Technical defects found 2026-12-11 stay fixed: JSON-LD carries the
//     fields its type needs, ids are unique, images carry alt, local assets
//     exist, and no form defaults to GET (a failed script must not put lead
//     details in the URL).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist/client";
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const text = (html) => decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === "_astro" || name === "_vercel") continue;
      out.push(...walk(p));
    } else if (name === "index.html") out.push(p);
  }
  return out;
}

const pages = walk(DIST).map((file) => {
  const rel = "/" + relative(DIST, file).replace(/index\.html$/, "");
  return { file, path: rel === "//" ? "/" : rel, html: readFileSync(file, "utf8") };
});

const failures = [];
const fail = (page, msg) => failures.push(`${page}: ${msg}`);

const titles = new Map();
const metas = new Map();

for (const { path, html } of pages) {
  const isGuide = path.startsWith("/guides/");

  // 1
  if (html.includes("[[CLIENT:")) fail(path, "contains [[CLIENT: placeholder");

  // 2
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
  const meta = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!title) fail(path, "missing <title>");
  if (!meta) fail(path, "missing meta description");
  if (title.length > 65) fail(path, `title is ${title.length} chars (max 65): ${title}`);
  if (meta.length > 160) fail(path, `meta description is ${meta.length} chars (max 160)`);
  if (title) titles.set(title, [...(titles.get(title) || []), path]);
  if (meta) metas.set(meta, [...(metas.get(meta) || []), path]);

  // 3
  const dashRe = /[–—]/;
  if (dashRe.test(title)) fail(path, "dash in title");
  if (dashRe.test(meta)) fail(path, "dash in meta description");
  if (!isGuide) {
    for (const m of html.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g)) {
      if (dashRe.test(text(m[2]))) fail(path, `dash in h${m[1]}: ${text(m[2])}`);
    }
  }
  if (/[&]/.test(title)) fail(path, "ampersand in title");

  // 4
  if (html.includes("&amp;amp;")) fail(path, "contains &amp;amp;");

  // 5
  const faqSchemas = [];
  const articleSchemas = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const json = JSON.parse(m[1]);
      if (json["@context"] !== "https://schema.org" || !json["@type"]) fail(path, "JSON-LD missing @context or @type");
      if (json["@type"] === "FAQPage") {
        faqSchemas.push(json);
        if (!Array.isArray(json.mainEntity) || !json.mainEntity.length) fail(path, "FAQPage has no questions");
      }
      if (json["@type"] === "BreadcrumbList") {
        (json.itemListElement || []).forEach((item, i) => {
          if (item.position !== i + 1 || !item.name || !item.item) fail(path, `breadcrumb ${i + 1} is malformed`);
        });
        if (!json.itemListElement?.length) fail(path, "BreadcrumbList is empty");
      }
      if (json["@type"] === "Article") {
        articleSchemas.push(json);
        if (!json.headline || !json.datePublished || !json.dateModified) fail(path, "Article missing headline or dates");
      }
      if (json["@type"] === "Service" && (!json.name || !json.provider)) fail(path, "Service missing name or provider");
      if (json["@type"] === "Service" && json.url !== "https://www.arizonapigeonproofing.com" + path) fail(path, `Service schema url is ${json.url}, expected the page canonical`);
    } catch (e) {
      fail(path, `JSON-LD does not parse: ${e.message}`);
    }
  }
  const visible = [
    ...html.matchAll(/<details class="faq-item[^"]*"[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/details>/g),
  ].map((m) => ({ q: text(m[1]), a: text(m[2]) }));
  if (faqSchemas.length > 1) fail(path, "more than one FAQPage block");
  if (faqSchemas.length === 1 && visible.length) {
    const schema = faqSchemas[0].mainEntity.map((e) => ({ q: text(e.name), a: text(e.acceptedAnswer.text) }));
    if (schema.length !== visible.length) {
      fail(path, `FAQ schema has ${schema.length} questions, page shows ${visible.length}`);
    } else {
      schema.forEach((s, i) => {
        if (s.q !== visible[i].q || s.a !== visible[i].a) fail(path, `FAQ #${i + 1} schema text differs from visible text`);
      });
    }
  } else if (visible.length && !faqSchemas.length) {
    fail(path, "visible FAQ but no FAQPage schema");
  }

  // 14: guide article meta must match its Article schema. The guides index
  // is a listing, not an article, so it is the one /guides/ path excluded.
  if (path.startsWith("/guides/") && path !== "/guides/") {
    const metaContent = (property) => {
      for (const m of html.matchAll(/<meta\s[^>]*>/g)) {
        const tag = m[0];
        if ((tag.match(/\sproperty="([^"]*)"/) || [])[1] === property) return (tag.match(/\scontent="([^"]*)"/) || [])[1];
      }
      return undefined;
    };
    if (metaContent("og:type") !== "article") fail(path, `guide article og:type is ${metaContent("og:type")}, expected article`);
    if (articleSchemas.length !== 1) {
      fail(path, `guide article has ${articleSchemas.length} Article JSON-LD blocks (expected exactly 1)`);
    } else {
      if (metaContent("article:published_time") !== articleSchemas[0].datePublished) fail(path, "article:published_time differs from Article datePublished");
      if (metaContent("article:modified_time") !== articleSchemas[0].dateModified) fail(path, "article:modified_time differs from Article dateModified");
    }
  }

  // 19: the estimator must not fall back to the default hero social
  // image, and its page-correct image must carry dimensions and alt.
  if (path === "/pigeon-proofing-cost-estimator/") {
    const ogImage = (html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/) || [])[1] || "";
    if (ogImage.includes("hero-solar-roof")) fail(path, "estimator og:image is the default site hero, expected the mesh corner photo");
    if (!/<meta[^>]+property="og:image:width"[^>]+content="[^"]+"/.test(html)) fail(path, "estimator missing og:image:width");
    if (!/<meta[^>]+property="og:image:height"[^>]+content="[^"]+"/.test(html)) fail(path, "estimator missing og:image:height");
    if (!/<meta[^>]+property="og:image:alt"[^>]+content="[^"]+"/.test(html)) fail(path, "estimator missing og:image:alt");
    if (!/<meta[^>]+name="twitter:image:alt"[^>]+content="[^"]+"/.test(html)) fail(path, "estimator missing twitter:image:alt");
  }

  // 20: city service pages must not fall back to the default hero social
  // image, and their on-page photo must carry dimensions and alt.
  if (/^\/(pigeon-proofing-solar-panels|solar-panel-cleaning)\/[^/]+\/$/.test(path)) {
    const ogImage = (html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/) || [])[1] || "";
    if (ogImage.includes("hero-solar-roof")) fail(path, "city page og:image is the default site hero, expected the on-page photo");
    if (!/<meta[^>]+property="og:image:width"[^>]+content="[^"]+"/.test(html)) fail(path, "city page missing og:image:width");
    if (!/<meta[^>]+property="og:image:height"[^>]+content="[^"]+"/.test(html)) fail(path, "city page missing og:image:height");
    if (!/<meta[^>]+property="og:image:alt"[^>]+content="[^"]+"/.test(html)) fail(path, "city page missing og:image:alt");
    if (!/<meta[^>]+name="twitter:image:alt"[^>]+content="[^"]+"/.test(html)) fail(path, "city page missing twitter:image:alt");
  }

  // 8
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/) || [])[1];
  const expectedCanonical = "https://www.arizonapigeonproofing.com" + path;
  if (!canonical) fail(path, "missing canonical");
  else if (canonical !== expectedCanonical) fail(path, `canonical is ${canonical}, expected ${expectedCanonical}`);
  if (!/<meta[^>]+property="og:image"[^>]+content="[^"]+"/.test(html)) fail(path, "missing og:image");
  // 10
  const seenIds = new Set();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) {
    if (seenIds.has(m[1])) fail(path, `duplicate id: ${m[1]}`);
    seenIds.add(m[1]);
  }
  for (const m of html.matchAll(/<img\s[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) fail(path, "img without alt attribute");
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) fail(path, "img without width and height");
  }
  for (const m of html.matchAll(/<form\s[^>]*>/g)) {
    if (!/\smethod="post"/i.test(m[0])) fail(path, "form without method post");
  }
  const localAssets = new Set();
  for (const m of html.matchAll(/<(?:img|script|source|link)\s[^>]*?\s(?:src|href)="([^"]+)"/g)) localAssets.add(decode(m[1]));
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) localAssets.add(decode(part.trim().split(/\s+/)[0]));
  }
  for (const asset of localAssets) {
    // Vercel injects its analytics routes at the edge; they are not in dist.
    if (!asset.startsWith("/") || asset.startsWith("/_vercel/")) continue;
    const assetPath = asset.split(/[?#]/)[0];
    if (assetPath && !existsSync(join(DIST, assetPath))) fail(path, `missing local asset: ${assetPath}`);
  }
  // 11: social images must point at files the build actually emitted.
  for (const m of html.matchAll(/<meta[^>]+(?:property="og:image"|name="twitter:image")[^>]+content="([^"]+)"/g)) {
    const raw = decode(m[1]);
    const origin = "https://www.arizonapigeonproofing.com";
    if (!raw.startsWith(origin + "/") && !raw.startsWith("/")) continue;
    let imagePath = (raw.startsWith(origin) ? raw.slice(origin.length) : raw).split(/[?#]/)[0];
    try { imagePath = decodeURIComponent(imagePath); } catch { /* keep the raw path */ }
    if (imagePath && !existsSync(join(DIST, imagePath))) fail(path, `missing social image: ${imagePath}`);
  }
  const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1Count !== 1) fail(path, `has ${h1Count} h1 elements (expected exactly 1)`);
}

for (const [t, ps] of titles) if (ps.length > 1) fail(ps.join(", "), `duplicate title: ${t}`);
for (const [m, ps] of metas) if (ps.length > 1) fail(ps.join(", "), `duplicate meta description: ${m.slice(0, 70)}...`);

// 6 + 7: internal links, orphans, sitemap
const byPath = new Map(pages.map((p) => [p.path, p]));
const inbound = new Map(pages.map((p) => [p.path, 0]));
const ids = new Map(pages.map((p) => [p.path, new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

for (const { path, html } of pages) {
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    let href = decode(m[1]);
    if (/^(mailto:|tel:|https?:\/\/(?!www\.arizonapigeonproofing\.com))/.test(href)) continue;
    href = href.replace(/^https?:\/\/www\.arizonapigeonproofing\.com/, "");
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const [beforeFrag, frag] = href.split("#");
    const pathPart = beforeFrag.split("?")[0];
    const target = pathPart === "" ? path : pathPart;
    if (!byPath.has(target)) {
      if (existsSync(join(DIST, target)) && statSync(join(DIST, target)).isFile()) continue; // asset
      fail(path, `broken internal link: ${href}`);
      continue;
    }
    if (target !== path) inbound.set(target, (inbound.get(target) || 0) + 1);
    if (frag && !ids.get(target).has(frag)) fail(path, `link to missing anchor: ${href}`);
  }
}

const sitemapFiles = existsSync(DIST) ? readdirSync(DIST).filter((f) => /^sitemap.*\.xml$/.test(f)) : [];
const sitemapUrls = new Set();
for (const f of sitemapFiles) {
  for (const m of readFileSync(join(DIST, f), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls.add(m[1].replace(/^https?:\/\/[^/]+/, ""));
  }
}
for (const p of sitemapUrls) {
  if (p.endsWith(".xml")) continue;
  if (/\.(md|txt)$/.test(p)) fail("sitemap", `lists a non-HTML agent file: ${p}`);
  else if (!byPath.has(p)) fail("sitemap", `lists a URL with no built page: ${p}`);
  else {
    if (/<meta name="robots" content="[^"]*noindex/.test(byPath.get(p).html)) fail(p, "noindex page is in the sitemap");
    if (p !== "/" && !inbound.get(p)) fail(p, "orphan page (no inbound internal links)");
  }
}
for (const noindexed of ["/terms/", "/privacy/"]) {
  if (sitemapUrls.has(noindexed)) fail("sitemap", `${noindexed} must not be in the sitemap`);
  const page = byPath.get(noindexed);
  if (page && !/<meta name="robots" content="noindex, follow"/.test(page.html)) fail(noindexed, "missing noindex, follow meta");
}

// 11: the sitemap loop above cannot see a page silently dropped from it.
for (const { path, html } of pages) {
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  if (!sitemapUrls.has(path)) fail(path, "indexable page is missing from the sitemap");
}

// 11: walk() only collects index.html, so check the 404 explicitly.
const notFoundFile = [join(DIST, "404.html"), join(DIST, "404", "index.html")].find((f) => existsSync(f));
if (!notFoundFile) {
  fail("404", "no built 404.html or 404/index.html");
} else {
  const html = readFileSync(notFoundFile, "utf8");
  if (!/<meta name="robots" content="[^"]*noindex/.test(html)) fail("404", "missing noindex meta");
  const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1Count !== 1) fail("404", `has ${h1Count} h1 elements (expected exactly 1)`);
  if (sitemapUrls.has("/404/") || sitemapUrls.has("/404.html")) fail("sitemap", "404 must not be in the sitemap");
  const ownIds = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    let href = decode(m[1]);
    if (/^(mailto:|tel:|https?:\/\/(?!www\.arizonapigeonproofing\.com))/.test(href)) continue;
    href = href.replace(/^https?:\/\/www\.arizonapigeonproofing\.com/, "");
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const [beforeFrag, frag] = href.split("#");
    const target = beforeFrag.split("?")[0];
    if (target === "") {
      if (frag && !ownIds.has(frag)) fail("404", `link to missing anchor: ${href}`);
      continue;
    }
    if (!byPath.has(target)) {
      if (existsSync(join(DIST, target)) && statSync(join(DIST, target)).isFile()) continue;
      fail("404", `broken internal link: ${href}`);
      continue;
    }
    if (frag && !ids.get(target).has(frag)) fail("404", `link to missing anchor: ${href}`);
  }
}


// 12: absolute site URLs in the agent files must resolve in the build.
const agentFiles = [];
if (!existsSync(join(DIST, "llms.txt"))) fail("llms.txt", "missing from the build");
else agentFiles.push("llms.txt");
if (existsSync(join(DIST, "llms-full.txt"))) agentFiles.push("llms-full.txt");
if (existsSync(join(DIST, "agents"))) {
  for (const f of readdirSync(join(DIST, "agents")).filter((f) => f.endsWith(".md"))) agentFiles.push(join("agents", f));
}
for (const file of agentFiles) {
  const body = readFileSync(join(DIST, file), "utf8");
  const seen = new Set();
  for (const m of body.matchAll(/https?:\/\/(?:www\.)?arizonapigeonproofing\.com[^\s<>"'`\]]*/g)) {
    // Markdown closers and sentence punctuation are not part of the URL.
    const url = m[0].replace(/[).,;:!?*_}]+$/, "");
    if (seen.has(url)) continue;
    seen.add(url);
    let urlPath = url.replace(/^https?:\/\/(?:www\.)?arizonapigeonproofing\.com/, "").split(/[?#]/)[0] || "/";
    try { urlPath = decodeURIComponent(urlPath); } catch { /* keep the raw path */ }
    const builtFile = join(DIST, urlPath);
    if (byPath.has(urlPath) || sitemapUrls.has(urlPath)) continue;
    if (existsSync(builtFile) && statSync(builtFile).isFile()) continue;
    fail(file, `unresolved site URL: ${url}`);
  }
}

// 13: coverage parity. Dist only, so internal source comments cannot
// false-positive. Corrected negations ("no service pages", "there are no
// Phoenix service pages") must not match these claim patterns.
// Scoped to coverage claims, not any "pages are built": a guide legitimately
// says companion pages are built for a purpose, and that must keep passing.
const coverageClaims = [
  /\bpages\s+(?:are\s+)?built[,.]?\s+(?:and\s+)?waiting\b/i,
  /\bPhoenix(?:\s+Metro)?\s+(?:service\s+)?pages\s+(?:exist|are\s+live|(?:are\s+)?built)\b/i,
];
const coverageTargets = pages.map(({ path, html }) => [path, html]);
if (notFoundFile) coverageTargets.push(["404", readFileSync(notFoundFile, "utf8")]);
for (const file of agentFiles) coverageTargets.push([file, readFileSync(join(DIST, file), "utf8")]);
for (const [name, body] of coverageTargets) {
  for (const claim of coverageClaims) {
    const m = body.match(claim);
    if (m) fail(name, `false coverage claim: "${m[0]}" (Tucson Metro only is live; Phoenix and the rest have no service pages)`);
  }
}

// 15: stars label, new-tab source links announce themselves, footer year.
for (const { path, html } of pages) {
  for (const m of html.matchAll(/<div class="stars"([^>]*)>/g)) {
    if (!/aria-label="Rated 5 out of 5 stars"/.test(m[1])) fail(path, "testimonial stars have no screen reader rating label");
  }
  for (const m of html.matchAll(/<a class="source"[^>]*target="_blank"[^>]*>/g)) {
    if (!/aria-label="[^"]*\(opens in new tab\)"/.test(m[0])) fail(path, "source link opens a new tab without announcing it in its aria-label");
  }
  const yearMatch = html.match(/© (\d{4}) Arizona Pigeon Proofing/);
  if (yearMatch && Number(yearMatch[1]) !== new Date().getFullYear()) fail(path, `footer copyright year is ${yearMatch[1]}, expected ${new Date().getFullYear()}`);
}

// 16: icon links on every page, icon files in dist.
for (const { path, html } of pages) {
  if (!html.includes('href="/favicon.ico"')) fail(path, "missing ICO favicon link");
  if (!html.includes('href="/favicon-192.png"')) fail(path, "missing PNG favicon link");
  if (!html.includes('rel="apple-touch-icon"')) fail(path, "missing apple-touch-icon link");
}
for (const icon of ["favicon.ico", "favicon-192.png", "apple-touch-icon.png", "favicon.svg"]) {
  if (!existsSync(join(DIST, icon))) fail("dist", `icon file ${icon} missing from build output`);
}

// 17: /sitemap.xml permanently redirects to the sitemap index.
try {
  const vercelConfig = JSON.parse(readFileSync("vercel.json", "utf8"));
  const sitemapRedirect = (vercelConfig.redirects || []).some(
    (r) => r.source === "/sitemap.xml" && r.destination === "/sitemap-index.xml" && r.permanent === true
  );
  if (!sitemapRedirect) fail("vercel.json", "missing permanent /sitemap.xml to /sitemap-index.xml redirect");
} catch (e) {
  fail("vercel.json", `cannot verify sitemap redirect: ${e.message}`);
}

// 21: quote form accessibility round 2, on the two pages that carry the
// form. The honeypot field (name="company") is hidden from assistive tech
// on purpose and is exempt from the label rule.
for (const { path, html } of pages) {
  if (path !== "/quote/" && path !== "/contact/") continue;
  const formMatch = html.match(/<form class="quote-form"[\s\S]*?<\/form>/);
  if (!formMatch) {
    fail(path, "quote form missing");
    continue;
  }
  const formHtml = formMatch[0];
  const labelFors = new Set([...formHtml.matchAll(/<label[^>]*\sfor="([^"]+)"/g)].map((m) => m[1]));
  for (const m of formHtml.matchAll(/<(?:input|select|textarea)\s[^>]*>/g)) {
    const tag = m[0];
    const name = (tag.match(/\sname="([^"]+)"/) || [])[1] || "";
    if (name === "company") continue;
    const id = (tag.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) {
      fail(path, `quote form field "${name}" has no id for its label`);
      continue;
    }
    if (!labelFors.has(id)) fail(path, `quote form field "${name}" id "${id}" has no matching label for`);
  }
  if (!/<p class="form-status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/.test(formHtml))
    fail(path, "quote form status region must carry aria-live polite and aria-atomic true");
}

// 22: heading and landmark hygiene, on every built page. Footer column
// titles render as <p class="footer-heading">, the header nav is the
// labelled primary landmark, and city cross-link titles are h2.
for (const { path, html } of pages) {
  if (/<h2>\s*(?:Services|Locations|Company)\s*<\/h2>/.test(html))
    fail(path, "footer column title is an h2; footer titles are labels, not headings");
  if (!/<p class="footer-heading"[^>]*>Services<\/p>/.test(html))
    fail(path, "footer column titles missing their label markup");
  if (!/<nav class="main"[^>]*aria-label="Primary"/.test(html))
    fail(path, "primary nav landmark must carry aria-label Primary");
  if (/<h3>\s*Also serving nearby\s*<\/h3>/.test(html) || /<h3>\s*Other service in /.test(html))
    fail(path, "city cross-link section title is an h3; it is a top-level section and must be h2");
}

// 23: city photo weight budget. The two shared city photo components cap
// generated variant quality at 70 and widths at 1140, after the Dec 27, 2026
// audit found 1140w JPG and WebP variants at 195 to 218 KB on cleaning city
// pages with no quality cap set. Source check, like the vercel.json guard.
try {
  const { readFileSync: readSrc } = await import("node:fs");
  for (const comp of ["src/components/PigeonPhoto.astro", "src/components/CleaningPhoto.astro"]) {
    const src = readSrc(comp, "utf8");
    if (!src.includes("quality={70}")) fail(comp, "city photo Picture must cap quality at 70 (Dec 27 weight budget)");
    if (!src.includes("widths={[480, 760, 1140]}")) fail(comp, "city photo Picture widths must stay [480, 760, 1140]");
  }
} catch (e) {
  fail("scripts/check-seo.mjs", "cannot verify city photo weight budget: " + e.message);
}

// 24: redirect integrity. Repo controlled redirects must land in one
// hop: a destination that is itself a source is a chain, a destination
// that is not a built page or an emitted file is a dead end, and an
// internal link to a source makes every visitor pay the hop.
try {
  const vercelConfig24 = JSON.parse(readFileSync("vercel.json", "utf8"));
  const redirects24 = vercelConfig24.redirects || [];
  const sources24 = new Set(redirects24.map((r) => r.source));
  const norm24 = (u) => (u.endsWith("/") ? u : u + "/");
  for (const r of redirects24) {
    if (!r.destination.startsWith("/")) continue;
    if (sources24.has(r.destination) || sources24.has(r.destination.replace(/\/$/, "")))
      fail("vercel.json", `redirect destination ${r.destination} is itself a redirect source (chain)`);
    const asPage = sitemapUrls.has("https://www.arizonapigeonproofing.com" + norm24(r.destination));
    const asFile = existsSync(join(DIST, r.destination.replace(/^\//, "")));
    if (!asPage && !asFile)
      fail("vercel.json", `redirect destination ${r.destination} is not a built page or emitted file`);
  }
  for (const { path, html } of pages) {
    for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
      if (sources24.has(m[1])) fail(path, `internal link points at redirect source ${m[1]}; link the destination directly`);
    }
  }
} catch (e) {
  fail("vercel.json", `cannot verify redirect integrity: ${e.message}`);
}

if (failures.length) {
  console.error(`\nSEO checks FAILED (${failures.length}):`);
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}
console.log(`SEO checks passed: ${pages.length} pages, ${sitemapUrls.size} sitemap URLs.`);
