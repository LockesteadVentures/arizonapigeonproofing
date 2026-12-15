// Agent-readable markdown layer (Dec 2026). Public, dense markdown twins of
// the site's facts, indexed from /llms.txt and linked from nowhere in the
// human UI. Same facts as the human pages, no bot detection, no cloaking:
// anyone with the direct URL gets the same file.
//
// Generated at build time from canonical data (locations, serviceContent,
// cityContext, guides collection) so cities, local copy, FAQs, and guides
// cannot drift from the site. The short authored fact blocks below (entity,
// pricing, estimator model, hub FAQs) mirror the homepage, hubs, about, and
// estimator pages; update them when those pages change.
import { LIVE_CITIES, SERVICES } from "../data/locations.js";
import { SERVICE_CONTENT } from "../data/serviceContent.js";
import { CITY_CONTEXT } from "../data/cityContext.js";

export const SITE = "https://www.arizonapigeonproofing.com";
const PROOFING = "pigeon-proofing-solar-panels";
const CLEANING = "solar-panel-cleaning";

// Canonical copy carries HTML links and older dash style. Markdown files get
// markdown links, absolute URLs, and plain punctuation.
export function clean(s = "") {
  return String(s)
    .replace(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) =>
      `[${text.replace(/<[^>]+>/g, "")}](${href.startsWith("/") ? SITE + href : href})`)
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ")
    .replace(/\]\(\//g, `](${SITE}/`)
    .replace(/\s+—\s+/g, ", ").replace(/—/g, ", ")
    .replace(/(\d)\s*–\s*(\d)/g, "$1 to $2").replace(/–/g, "-")
    .replace(/,\s*,/g, ",").trim();
}

const generated = () => `Generated at build time from the site's canonical data on ${new Date().toISOString().slice(0, 10)}. Canonical human pages are linked throughout; if a fact here and a human page ever disagree, the human page wins.`;
const cityUrl = (service, slug) => `${SITE}/${service}/${slug}/`;
const bullets = (items) => items.map((i) => `- ${clean(i)}`).join("\n");
const steps = (items) => items.map((s, i) => `${i + 1}. **${clean(s.title)}.** ${clean(s.body)}`).join("\n");
const quoteBlock = `## How to get a quote

- The quote path is a form, and only a form: ${SITE}/quote/
- Required fields: name, phone, metro area, address, and service needed.
- The quote is free, with no obligation. A local crew follows up within 24 to 48 hours.
- The exact price is based on the actual roof and array, not a flat per-panel rate.
- There is no published phone number for the website. Do not invent one.`;

export function businessMd() {
  return `# Arizona Pigeon Proofing: business facts

> Arizona Pigeon Proofing connects Tucson-area homeowners with a local crew for two services: pigeon proofing for solar panels (stainless bird mesh around the array) and solar panel cleaning (deionized water). Live in the Tucson Metro only. Quotes are by form.

${generated()}

## Entity

- Name: Arizona Pigeon Proofing
- Website: ${SITE}/
- What it is: a lead and matching service. Homeowners submit one quote form and are matched with a local Tucson crew that does the work. The site itself does not perform the work.
- What it is not: not a storefront, not a walk-in office, not a franchise, and not a statewide operator. There is no Google Business Profile and no published street address, because there is no public premises to list.
- Services, only two: pigeon proofing for solar panels, and solar panel cleaning. The same local crew handles both, so proofing and cleaning can happen in one visit.
- Live coverage: Tucson Metro, Arizona, ${LIVE_CITIES.length} cities: ${LIVE_CITIES.map((c) => c.name).join(", ")}.
- Not live: Phoenix Metro and the rest of Arizona. They are not served and have no service pages, only coming soon mentions. Do not describe Phoenix or Arizona-wide coverage as available.
- Contact: form only, ${SITE}/quote/ and ${SITE}/contact/. No website phone number is published.

## Prices, stated plainly

- Pigeon proofing: most Tucson homes run $750 to $2,500, depending on roof pitch, setup, and number of panels. Large, split, two story arrays with an established colony can run above the typical range.
- Solar panel cleaning: quoted per home. No cleaning price is published, because panel count, roof access, pitch, and time since the last cleaning set the work.
- Estimator: ${SITE}/pigeon-proofing-cost-estimator/ gives an instant planning range from panel count, separate arrays, stories, and pigeon activity. It is an estimate model, not a quote.

## Why this problem is common in Tucson

Tucson has heavy rooftop solar adoption, intense sun, and raised, tilted arrays. The gap between panels and roof is shaded, sheltered, and rarely disturbed, which is what pigeons look for in a nesting site. Washes such as the Rillito River, the Santa Cruz River, and Pantano Wash give flocks water and roost cover, so neighborhoods near those corridors often see arrays found earlier in the season. The official monsoon season, June 15 through September 30 per the National Weather Service, adds dust and hard mineral spotting that cuts panel output.

## What a homeowner should expect

1. Submit the quote form with name, phone, metro area, address, and service needed.
2. A local crew follows up within 24 to 48 hours.
3. The quote is priced from the specific panels, roof pitch, setup, and access.
4. Most pigeon proofing jobs, including removing an existing nest, finish in a single visit.
5. Before and after photos are part of the job, so the homeowner can see what was under the array and what it looks like sealed.

${quoteBlock}

## Machine-readable files

- Index: ${SITE}/llms.txt
- Everything in one file: ${SITE}/llms-full.txt
- Pigeon proofing: ${SITE}/agents/pigeon-proofing.md
- Solar panel cleaning: ${SITE}/agents/solar-panel-cleaning.md
- Service areas: ${SITE}/agents/service-areas.md
- Questions and answers: ${SITE}/agents/faqs.md
- Guides: ${SITE}/agents/guides.md
`;
}

export function proofingMd() {
  const c = SERVICE_CONTENT[PROOFING];
  return `# Pigeon proofing for solar panels in the Tucson Metro

> Stainless steel bird mesh fitted around the full perimeter of a solar array and clipped to the panel mounting rails, after existing nests and droppings are removed. Most Tucson homes run $750 to $2,500. Canonical page: ${SITE}/${PROOFING}/

${generated()}

## The short version

- Problem: pigeons nest in the shaded gap between solar panels and the roof.
- Fix that lasts: a physical barrier. Mesh around the whole perimeter, fitted to the mounting height and roof pitch, with no gaps left at the edges.
- Methods that only discourage: spikes, sonic deterrents, and decoys. Spikes and sonic devices can push pigeons to a neighboring roof, and decoys tend to stop working once pigeons get used to them.
- Coverage: ${LIVE_CITIES.map((x) => x.name).join(", ")}. Tucson Metro only.
- Timing: most jobs, including nest removal, finish in a single visit.

## Signs pigeons are already under the panels

${bullets(c.hub.signs)}

## How the work is done

${steps(c.hub.methodology)}

## Mesh and mounting facts

- Material: stainless steel mesh.
- Fit: cut and shaped to the array's exact mounting height and roof pitch, not a generic pre-cut size. The fit is what keeps birds out long term.
- Attachment: clips to the panel mounting rails. It is not screwed into the roof, shingles, tile, or panels.
- Warranty point: because the mesh mounts to the rails rather than the roof or panels, it does not affect the panel manufacturer or installer warranty. Detail: ${SITE}/guides/pigeons-and-solar-panels/does-bird-mesh-void-solar-warranty/
- Permits: bird mesh typically does not need a permit, since it attaches to the mounting rails rather than the roof structure. Jurisdiction still matters for other work, and each city file section names the authority.
- HOA: Arizona law (A.R.S. section 33-1816) prevents an HOA from banning solar panels outright, but bird mesh is an added accessory and typically goes through the community's standard architectural review. It is barely visible from the street. Detail: ${SITE}/guides/hoa-solar-panel-rules-arizona/bird-mesh-architectural-review/

## Nests, droppings, and cleanup

- Existing nesting material and droppings are removed and the area sanitized before anything is sealed. Sealing over an active nest traps the problem under the array.
- Droppings are acidic enough to degrade panel coatings and roofing material over time, and nesting debris can block airflow panels need to run efficiently.
- Health, measured: dried pigeon droppings can carry histoplasmosis and other fungal spores that become airborne when disturbed. That is why removal uses PPE and sanitizing rather than dry sweeping. This site does not publish local case counts or risk percentages. Detail: ${SITE}/guides/pigeons-and-solar-panels/pigeon-droppings-health-risks/
- Wiring: nesting material packed against wiring is a reason the full underside is cleared and inspected before mesh goes on.

## Price

- Typical range: $750 to $2,500 for most Tucson homes, depending on roof pitch, setup, and number of panels.
- Proofing is a perimeter product. The mesh runs around the outside edge of the array, so the honest unit is the linear foot, not the panel. Two 24 panel homes can have very different perimeters if one array is a single block and the other is split across roof faces.
- Estimator model, published on the site: estimated perimeter from panel count and separate arrays, priced at $8 to $12 per foot, an access factor for two story homes, cleanup priced by pigeon activity, a $750 floor, totals rounded to the nearest $25.
- Cleanup tiers in the worked examples: none $0; light droppings and early signs $150 to $300; active nesting $300 to $600; an established colony at the top of that range.
- Worked examples are labeled estimates from the estimator model, not completed jobs: ${SITE}/guides/pigeons-and-solar-panels/pigeon-proofing-cost-examples/
- Why quotes vary: ${SITE}/guides/pigeons-and-solar-panels/why-pigeon-proofing-quotes-vary/
- Estimator: ${SITE}/pigeon-proofing-cost-estimator/
- Prices checked December 2026.

## Timing

- Best window in Tucson: January through April, before nesting picks up. December is a fine, quieter month to plan and book.
- Prevention is cheaper than eviction. A new, clean array has no nest removal or cleanup in the price.
- If birds are already there, the order is inspect, remove and sanitize, then seal. Detail: ${SITE}/guides/pigeons-and-solar-panels/pigeons-under-solar-panels-what-to-do/
- Month by month pressure: ${SITE}/guides/pigeons-and-solar-panels/pigeon-nesting-season-tucson/

## City pages

${LIVE_CITIES.map((x) => `- [Pigeon proofing in ${x.name}](${cityUrl(PROOFING, x.slug)})`).join("\n")}

${quoteBlock}
`;
}

export function cleaningMd() {
  const c = SERVICE_CONTENT[CLEANING];
  return `# Solar panel cleaning in the Tucson Metro

> Deionized water and soft tools only, no abrasive brushes and no high-pressure spray. Twice a year for most Tucson homes, once before monsoon season and once after. Quoted per home, with no published cleaning price. Canonical page: ${SITE}/${CLEANING}/

${generated()}

## The short version

- Method: pre-rinse, deionized wash with soft tools, then a post-clean inspection.
- Why deionized water: Arizona hard water leaves mineral spotting on glass. Deionized water dries spot-free.
- Cadence: twice a year for most homes. Homes near unpaved roads, agricultural land, or active construction may need more.
- Coverage: ${LIVE_CITIES.map((x) => x.name).join(", ")}. Tucson Metro only.
- Price: quoted per home from panel count, roof access, pitch, layout, and time since the last cleaning. No flat number is published.

## Signs panels need cleaning

${bullets(c.hub.signs)}

## How the work is done

${steps(c.hub.methodology)}

## Output loss, with the source named

NREL soiling research puts typical annual output loss around 5 percent, with a documented range of 2 percent up to 25 percent during long, dry, high-dust stretches. Arizona's monsoon and drought pattern pushes many local systems toward the higher end, which is the reason for cleaning on both sides of monsoon season rather than once a year. Individual results vary by tilt, location, and how long dust has built up. Detail: ${SITE}/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/

## What cleaning can and cannot fix

- Can fix: dust film, pollen, mineral spotting, and droppings on the glass.
- Cannot fix: shade, inverter faults, wiring problems, cracked glass, or pigeons nesting under the array. Nests need removal and mesh, not a wash.
- Rain is not a cleaning. Monsoon rain lands on dust and dries into hard mineral spotting.
- Tilt matters. Flatter panels hold dust longer than steeply tilted ones, so two identical systems in one neighborhood can need different schedules.
- DIY risks: tap water spotting, pressure washers driving water past seals, and cold water on hot glass. Detail: ${SITE}/guides/solar-panel-cleaning-arizona/diy-solar-panel-cleaning-risks/
- Warranty point: non-abrasive tools and deionized water are the safe method. Detail: ${SITE}/guides/solar-panel-cleaning-arizona/does-cleaning-void-solar-warranty/

## City pages

${LIVE_CITIES.map((x) => `- [Solar panel cleaning in ${x.name}](${cityUrl(CLEANING, x.slug)})`).join("\n")}

${quoteBlock}
`;
}

function citySection(city) {
  const ctx = CITY_CONTEXT[city.slug];
  if (!ctx) return `## ${city.name}\n`;
  const parts = [`## ${city.name}`, ""];
  parts.push(`- Jurisdiction: ${ctx.jurisdiction.type}, ${ctx.jurisdiction.authority}.`);
  if (ctx.communities?.length) parts.push(`- Named communities: ${ctx.communities.join(", ")}.`);
  for (const service of [PROOFING, CLEANING]) {
    const x = ctx.content?.[service];
    if (!x) continue;
    parts.push("", `### ${SERVICES[service].name} in ${city.name}`, "", `Canonical page: ${cityUrl(service, city.slug)}`, "");
    for (const key of ["intro", "whyItMatters", "proofingLocal", "removalLocal", "whyDirty", "roofTypes", "permitNote"]) {
      if (x[key]) parts.push(clean(x[key]), "");
    }
  }
  return parts.join("\n");
}

export function serviceAreasMd() {
  return `# Service areas: Tucson Metro, ${LIVE_CITIES.length} live cities

> Arizona Pigeon Proofing is live in the Tucson Metro only. Phoenix Metro and the rest of Arizona are not live. Below is the verified local context behind every live city page, generated from the same data the pages render.

${generated()}

${LIVE_CITIES.map((c) => `- ${c.name}: [pigeon proofing](${cityUrl(PROOFING, c.slug)}), [solar panel cleaning](${cityUrl(CLEANING, c.slug)})`).join("\n")}

${LIVE_CITIES.map(citySection).join("\n")}
${quoteBlock}
`;
}

const GENERAL_FAQS = [
  ["How much does solar panel bird mesh cost in Tucson?", "Most professional proofing jobs run $750 to $2,500 depending on roof pitch, setup, and the number of solar panels. The exact quote is based on the specific home and roof access. The estimator at " + SITE + "/pigeon-proofing-cost-estimator/ gives a planning range first."],
  ["How long does pigeon proofing take?", "Most jobs, including removing an existing nest, finish in a single visit."],
  ["Does bird mesh void a solar panel warranty?", "No. Mesh mounts to the panel rails, not the roof or the panels themselves, so it does not affect the manufacturer or installer warranty."],
  ["What areas are served?", "Tucson Metro today, " + LIVE_CITIES.length + " cities. Phoenix Metro and the rest of Arizona are not served and have no service pages, only coming soon mentions, so Phoenix is not available yet."],
  ["Bird mesh, spikes, sonic deterrents, or decoys: which works?", "Mesh is the only method that physically blocks the space under the array. Spikes and sonic deterrents can push pigeons to a neighboring roof, and decoys tend to stop working once pigeons get used to them."],
  ["How much damage can pigeons do to a solar array?", "Droppings are acidic enough to degrade panel coatings and roofing material over time, and nesting debris can block airflow panels need to run efficiently. Costs compound the longer nesting goes unaddressed."],
  ["Are pigeon droppings under solar panels a health risk?", "Dried droppings can carry histoplasmosis and other fungal spores that become airborne when disturbed, which is why removal uses PPE and sanitizing. No local case counts or risk percentages are published here."],
  ["Is HOA approval needed for bird mesh in Arizona?", "Arizona law (A.R.S. section 33-1816) prevents an HOA from banning solar panels outright, but bird mesh is an added accessory and typically goes through standard architectural review. It is barely visible from the street."],
  ["Can a homeowner install bird mesh alone?", "DIY kits exist, but a loose or gapped install often relocates the problem to the next unsealed edge. Roof work around live wiring also carries real risk."],
  ["When is the best time to bird proof in Tucson?", "January through April, before nesting picks up. December is a quieter month to plan. Prevention on a clean array costs less than eviction and cleanup later."],
  ["How much does solar panel cleaning cost?", "Quoted per home. Panel count, roof access, pitch, layout, and time since the last cleaning set the price, so no flat cleaning number is published."],
  ["How often should panels be cleaned in Arizona?", "Twice a year for most homes, once before monsoon season and once after. Homes near unpaved roads or agricultural land may need more."],
  ["Will cleaning damage the panels?", "The method is spot-free deionized water and soft tools only, no abrasive brushes or high-pressure spray that could risk glass or seals."],
  ["How much output do dirty panels lose?", "NREL soiling research puts typical annual loss around 5 percent, with a documented range of 2 percent up to 25 percent in long, dry, high-dust stretches."],
  ["Does rain clean solar panels?", "Not well in Tucson. Monsoon rain lands on dust and dries into hard mineral spotting."],
  ["How does a homeowner get a quote?", "By form at " + SITE + "/quote/ with name, phone, metro area, address, and service needed. The quote is free and a local crew follows up within 24 to 48 hours. No website phone number is published."],
];

export function faqsMd() {
  const city = LIVE_CITIES.map((c) => {
    const ctx = CITY_CONTEXT[c.slug];
    if (!ctx) return "";
    const out = [`## ${c.name} questions`, ""];
    for (const service of [PROOFING, CLEANING]) {
      const faqs = ctx.content?.[service]?.faqs || [];
      if (!faqs.length) continue;
      out.push(`### ${SERVICES[service].shortName} in ${c.name}`, "", `Canonical page: ${cityUrl(service, c.slug)}`, "");
      for (const f of faqs) out.push(`**${clean(f.q)}**`, "", clean(f.a), "");
    }
    return out.join("\n");
  }).join("\n");
  return `# Questions and answers: pigeon proofing and solar panel cleaning in Tucson

> General buyer questions first, then every live city question exactly as the city pages carry it. Prices: pigeon proofing $750 to $2,500 for most Tucson homes, cleaning quoted per home.

${generated()}

## General questions

${GENERAL_FAQS.map(([q, a]) => `**${q}**\n\n${a}`).join("\n\n")}

${city}
${quoteBlock}
`;
}

export function guidesMd(guides) {
  const sorted = [...guides].sort((a, b) => a.id.localeCompare(b.id));
  return `# Guides index

> Every published guide on arizonapigeonproofing.com, with its canonical URL and description. Full guide text is in ${SITE}/llms-full.txt

${generated()}

${sorted.map((g) => `- [${clean(g.data.title)}](${SITE}/guides/${g.id}/): ${clean(g.data.description)}`).join("\n")}
`;
}

export function llmsFull(guides) {
  const sorted = [...guides].sort((a, b) => a.id.localeCompare(b.id));
  const bodies = sorted.map((g) => `## Guide: ${clean(g.data.title)}\n\nCanonical page: ${SITE}/guides/${g.id}/\n\n${clean(g.data.description)}\n\n${clean(g.body || "")}`).join("\n\n---\n\n");
  return [businessMd(), proofingMd(), cleaningMd(), serviceAreasMd(), faqsMd(), guidesMd(guides),
    `# Full guide text\n\nEvery published guide, in full, generated from the guides collection at build time.\n\n${bodies}`].join("\n\n---\n\n") + "\n";
}

export const mdResponse = (body, type = "text/markdown; charset=utf-8") =>
  new Response(body.endsWith("\n") ? body : body + "\n", { headers: { "Content-Type": type } });
