// Verified, real local context per Tucson-area city — named communities, jurisdiction
// status, and housing/terrain character. Sources checked via web research (see commit
// history); nothing here is invented. This is what makes each city page genuinely
// different instead of the same template with a name swapped in.
//
// jurisdiction: "incorporated" means the city/town has its own building & planning
// department (permits go through them); "unincorporated" means Pima County (or, for
// SaddleBrooke, Pinal County) handles it. Kept as reference data even though `content`
// below now carries the literal permit-note sentence per page rather than deriving it
// from this field — city-specific wording (Tucson, South Tucson) doesn't fit one formula.
//
// `content` holds the per-city, per-service copy drafted 2026-08-21 to fix the SEO
// audit's duplicate-content and FAQ-relevance findings: `whyItMatters` and `faqs[].a`
// are pre-authored HTML strings (trusted, static — safe to inject with set:html) so
// in-copy guide links can use varied, natural anchor text instead of bare URLs.

export const CITY_CONTEXT = {
  tucson: {
    jurisdiction: { type: "incorporated", authority: "City of Tucson" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "If you've got solar panels in Tucson, there's a good chance pigeons have already found the gap underneath them — it's the single most common service call we get, year-round, not just in spring.",
        whyItMatters:
          `Tucson's housing stock runs the full range — century-old adobe in the central neighborhoods, 1970s ranch homes, and brand-new subdivisions on the edges of the city — so roof pitch, mounting hardware, and panel age vary more here than almost anywhere else we work. That's exactly why we inspect the actual mounting height and roofline before quoting mesh instead of pricing off a flat per-panel rate. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">See what actually draws pigeons to a solar array in the first place</a>. Tucson's washes work the same way here as they do in the suburbs around it. The Rillito River across the north side, the Santa Cruz River down the west side, and Pantano Wash on the east side give flocks water, gravel bars, and tree cover, and neighborhoods within a short flight of those corridors, from the foothills fringe to the east side subdivisions along the Pantano, tend to see arrays found earlier in the season than interior blocks. Mature pines and palm trees in the older central neighborhoods add roost sites of their own, which is why two Tucson homes a mile apart can face very different pigeon pressure.`,
        permitNote:
          `Tucson is incorporated, so permits and inspections route through the City of Tucson rather than Pima County — though bird mesh itself typically doesn't need a permit, since it attaches to the mounting rails rather than the roof structure.`,
        faqs: [
          {
            q: "Do I need HOA approval for bird mesh in Tucson?",
            a: `It depends on the neighborhood — HOA review varies a lot within city limits. <a href="/guides/hoa-solar-panel-rules-arizona/bird-mesh-architectural-review/">See what a typical architectural review actually asks for</a>.`,
          },
          {
            q: "Does an older Tucson home need a different mesh install than new construction?",
            a: `Often, yes — older adobe and 1970s ranch roofs tend to use different mounting hardware than newer subdivisions, which is part of why every job starts with an in-person inspection instead of a blind quote. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">Ground-mounted arrays carry a different risk profile than roof-mounted ones, too</a>.`,
          },
          {
            q: "Which Tucson homes get pigeons under their panels first?",
            a: `Homes within a short flight of the washes usually see it first, because flocks move between water and roost sites along the Rillito, the Santa Cruz, and Pantano Wash. After that, it comes down to the array itself: a taller racking gap and a quiet, little-disturbed roof plane matter more than the age of the neighborhood. <a href="/guides/pigeons-and-solar-panels/pigeon-nesting-season-tucson/">How nesting season builds through the year in Tucson</a>.`,
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Tucson doesn't get Phoenix's dramatic haboobs, but the region's official monsoon season — June 15 through September 30, per the National Weather Service — still leaves enough dust and mineral spotting to measurably cut your panel output.",
        whyItMatters:
          `Tucson's housing stock is the most varied in the region — century-old adobe, 1970s ranch homes, and new edge-of-city subdivisions — which means roof access, panel tilt, and mounting hardware differ block to block. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What actually causes output loss from dust and pollen build-up</a>.`,
        permitNote:
          `Neither cleaning nor bird mesh typically requires a city permit on its own — cleaning doesn't alter anything structural. HOAs within city limits may still require a quick architectural review, but that applies to mesh installs, not cleaning visits.`,
        whyDirty:
          "Tucson panels pick up grime from several directions at once. Dry, windy spells lift dust off the Santa Cruz and Rillito washes and the open desert lots scattered through older neighborhoods, and mature trees in the central parts of town add a pollen film in spring. When monsoon rain finally arrives, it lands on that layer and dries into hard mineral spotting, because Tucson water runs hard and the rain picks up the dust sitting on the glass. Homes near unpaved roads or active construction see the build-up fastest, but no part of the city is exempt for long.",
        roofTypes:
          "Tucson roofs come in three broad types, and each one changes the job. Flat foam and adobe roofs in the central neighborhoods mean careful footing on a surface that cannot take a careless step, and a wash approach that keeps water moving off a flat plane. Tile on the 1970s ranch homes calls for walking the tile correctly so nothing cracks underfoot, and working around the curves where dust collects. Shingle on the newer edge-of-city builds is the most straightforward footing, but the steeper pitches on those homes change how the crew positions and rinses. Same water, same standard, three different visits.",
        faqs: [
          {
            q: "How can I tell if my panels actually need cleaning right now?",
            a: `Most solar monitoring apps show a daily output trend — a slow, steady dip that isn't explained by shorter days or cloud cover is the tell. <a href="/guides/solar-panel-cleaning-arizona/how-to-read-solar-monitoring-app-for-soiling/">How to read your monitoring app for soiling loss</a>.`,
          },
          {
            q: "How often should panels be cleaned in Tucson?",
            a: `Twice a year for most homes — once before monsoon season and once after. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal cleaning schedule for Tucson-area homes</a>.`,
          },
          {
            q: "Does an older Tucson roof change how the cleaning visit is done?",
            a: `Sometimes — older tile and shingle roofs need more careful footing and access planning than a new subdivision roof, which is part of why every job starts with an in-person look rather than a blind quote.`,
          },
        ],
      },
    },
  },

  "oro-valley": {
    jurisdiction: { type: "incorporated", authority: "Town of Oro Valley" },
    communities: ["Rancho Vistoso", "Sun City Oro Valley"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "In Oro Valley, the calls start in late spring, when nesting season hits the single-level rooflines of Sun City Oro Valley and droppings start appearing on Rancho Vistoso driveways and patios below the array.",
        whyItMatters:
          `Oro Valley incorporated in 1974 specifically so residents could set their own rules rather than be annexed by Tucson. Rancho Vistoso, its largest master-planned area, covers over 7,600 acres, and Sun City Oro Valley (formerly Sun City Vistoso) is a Del Webb 55+ community of roughly 2,500 single-level homes built 1987–1995 — the kind of low-slung roofline where a raised array creates an especially easy nesting gap. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">Signs pigeons are already using the space under your panels</a>. The town also sits between two wash corridors, the Canada del Oro Wash and Big Wash, and pigeons travel those corridors between water, roost sites, and feeding areas in the desert edge neighborhoods. Homes that back to open desert or a wash in Rancho Vistoso, and the neighborhoods along Tangerine Road, tend to see birds arrive earlier in the season than interior streets, because a raised array is one of the first sheltered roosts on the route. If your roof backs to open space, treat the first droppings on the patio as an early warning, not a one off event.`,
        permitNote:
          `Oro Valley is incorporated, so permits and inspections go through the Town of Oro Valley rather than the county.`,
        removalLocal:
          "In Sun City Oro Valley, where single-level rooflines make a raised array an easy nesting gap, we clear the space first and then seal it. Droppings that wash off the roof during monsoon rain often land on the driveways and patios below the array, so the cleanup covers the staining under the eave line as well, and we photograph the cleared underside before the mesh goes on.",
        proofingLocal:
          "Most Oro Valley arrays sit on tile or foam roofs over single story homes, and the two roof types change the job. On tile, the mesh has to follow the tile profile at the eave edge so birds cannot slip in through the curved gaps the tile leaves open. On foam and flat sections, common on patio covers and garage roofs in Sun City Oro Valley, the gap under a raised array is wider and easier to enter, so the full perimeter gets checked, including the short sides homeowners rarely see from the ground. Desert edge lots add one more factor: nesting material packed against wiring is the main reason we clear and inspect the full underside before any mesh goes on, rather than sealing over what is already there.",
        faqs: [
          {
            q: "Does Rancho Vistoso or Sun City Oro Valley require HOA approval for bird mesh?",
            a: `Most HOAs in both communities allow it since the mesh sits close to the panel and is barely visible from the street, but architectural review is common — we can provide spec sheets for submittal if yours requires one. <a href="/guides/hoa-solar-panel-rules-arizona/hoa-approval-spec-sheet/">What to submit for HOA approval</a>.`,
          },
          {
            q: "What does unpermitted bird mesh actually risk in an HOA community like Sun City Oro Valley?",
            a: `Mostly a fine-and-remove letter rather than anything structural — but it's an avoidable hassle. <a href="/guides/hoa-solar-panel-rules-arizona/installing-bird-mesh-without-hoa-approval-risk/">What actually happens if you skip HOA approval</a>.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Oro Valley?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "When do pigeons nest under panels in Oro Valley?",
            a: "Pigeons can breed through most of the year in southern Arizona, with the heaviest nesting from spring into early summer. Proofing in late winter, before the spring peak, usually means no active nests to clear and a simpler install. If birds are already under the array, we remove the nests first and then seal the gap in the same visit.",
          },
          {
            q: "Will bird mesh be visible from the street in Rancho Vistoso?",
            a: "The mesh mounts to the panel frame and sits in the shadow line under the array, so from street level it is hard to spot. That low profile is why most Oro Valley HOA reviews treat it as a minor submittal rather than a design change. We can supply the spec sheet your association asks for.",
          },
          {
            q: "We leave Oro Valley for the summer. Will pigeons move in while the house sits empty?",
            a: "That is one of the most common patterns in Sun City Oro Valley. A quiet roof with no foot traffic and no patio activity is exactly what nesting birds want, and a summer away gives a pair time to build, lay, and raise young under the array without ever being disturbed. Seasonal residents have two good options: proof the array before leaving in the spring, while it is still clean, or schedule an inspection for the week you return, before droppings and nesting material build up through a full monsoon season.",
          },
          {
            q: "How long does proofing take on a single story Oro Valley home?",
            a: "Most single story installs finish in one visit of a few hours. If birds are already nesting, removal and cleanup come first and can add time, especially where droppings have built up on the driveway or patio side of the roof. The mesh fitting itself is the faster half of the job. We photograph the cleared underside and the finished perimeter before we leave, so you can see both stages without climbing up there yourself.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Dust and pollen build up fast on Oro Valley rooftops — enough to measurably cut panel output within a few months of the last cleaning.",
        whyItMatters:
          `Oro Valley sits in the foothills directly under the Santa Catalinas, and that position shapes what lands on its rooftops: dust and pollen shed off the mountain front, settling on the master-planned communities below. Rancho Vistoso's 7,600+ acres and Sun City Oro Valley's roughly 2,500 single-level homes (built 1987–1995) both sit in the same wash of desert dust, which is why we recommend cleaning on each side of the season regardless of which community you're in. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What dust and pollen actually cost you in output</a>.`,
        permitNote:
          `Oro Valley is incorporated, so permits and inspections go through the Town of Oro Valley rather than the county — though a routine cleaning visit doesn't typically trigger either.`,
        whyDirty:
          "Oro Valley's signature film is pollen, not dust. Palo verde and mesquite trees across Rancho Vistoso and the desert-edge lots on the community's north and east edges bloom hard in spring, and the fine yellow pollen settles on the glass and holds there. Dust channeled down off the Catalinas adds a second layer, and the two mix into a film that plain rain does not rinse clean. Homes near the desert edge collect the most, because nothing between the open desert and the roofline slows the wind down. By early summer, a panel that looked fine in February can be carrying a full season of bloom.",
        faqs: [
          {
            q: "How often should I clean my solar panels in Oro Valley?",
            a: `Twice a year for most homes: once before monsoon season and once after. Heavy dust arrives ahead of the storms, and the rain leaves mineral spotting behind. Sun City Oro Valley's single-level rooflines make access easier than a two-story Rancho Vistoso custom home. <a href="/guides/solar-panel-cleaning-arizona/">See how often panels need cleaning</a>.`,
          },
          {
            q: "Does Sun City Oro Valley's HOA have rules about cleaning trucks or equipment on-site?",
            a: `Most 55+ community HOAs care more about noise windows and street parking than the cleaning itself — we schedule around both without you needing to ask.`,
          },
        ],
      },
    },
  },

  marana: {
    jurisdiction: { type: "incorporated", authority: "Town of Marana" },
    communities: ["Dove Mountain", "Gladden Farms"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Marana's fast growth means a lot of newer solar installs — and newer installs often sit up on taller racking, which pigeons treat as prime real estate.",
        whyItMatters:
          `Marana incorporated in 1977 and has grown fast since. Dove Mountain, in the Tortolita Mountain foothills, and Gladden Farms, with over 850 acres of parks and trails, are its two largest master-planned communities, both with active HOAs. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">How ground-mounted arrays compare to roof-mounted ones for nesting risk</a> — relevant here given how many newer Marana installs use taller racking. Active construction and the open farm fields around Gladden Farms and the newer northwest subdivisions mean more grit in the air year-round, and more birds moving between the fields and the rooftops around them. Marana also sits on the Santa Cruz River floodplain, and the river corridor, the farm fields, and the newer rooftops form a single circuit for local pigeons: feed in the fields, water along the river, roost and nest on the nearest sheltered roof. Homes in Gladden Farms sit closest to that circuit, while Dove Mountain homes trade the fields for desert edge roosting along the Tortolita foothills. Either way, a raised array is usually the most sheltered nesting spot on the street, which is why one unproofed home often draws birds that later spread to neighboring roofs.`,
        permitNote:
          `Marana is incorporated, so permits and inspections go through the Town of Marana rather than the county.`,
        removalLocal:
          "Many newer Dove Mountain and Gladden Farms installs use taller racking, so we check the full gap under the array before sealing it. Nesting material in a deep cavity can sit against the wiring runs, so clearing comes before any mesh is fitted, and the underside is photographed once it is clean.",
        proofingLocal:
          "Newer Marana construction changes the install in two ways. First, taller racking on recent installs leaves a deeper cavity under the array, deep enough for multiple nests side by side, so the underside gets a full inspection and clearing before mesh, not a spot check. Second, many Dove Mountain and Gladden Farms roofs are concrete tile, and the mesh has to be fitted to the tile profile at every edge so no curved tile gap is left open. Homes still surrounded by active construction phases see one extra pressure: grading and framing work keeps birds moving, and a finished roof next to an active phase is often the first quiet roost they find. If your street is still building out, earlier proofing is cheaper than proofing after the first nesting season.",
        faqs: [
          {
            q: "Do Dove Mountain and Gladden Farms have different HOA rules for solar equipment?",
            a: `Both have active community associations with architectural guidelines, though neither typically restricts bird mesh once it's clear the install doesn't alter the roofline. We handle the paperwork if a submittal is required. <a href="/guides/hoa-solar-panel-rules-arizona/bird-mesh-architectural-review/">What a typical architectural review actually checks for</a>.`,
          },
          {
            q: "Are newer Dove Mountain and Gladden Farms homes more prone to nesting under panels?",
            a: `Often, yes — taller racking on newer installs creates a bigger, more sheltered gap than older flush-mount setups. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why pigeons choose the space under a panel in the first place</a>.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Marana?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "Should I proof a new Marana home before pigeons show up?",
            a: "Yes, if the home is in an active building phase or backs to farm fields or open desert. Proofing a clean array is a simpler job than removing nests and droppings first, and new phases in Gladden Farms and Dove Mountain draw displaced birds as construction moves through. The mesh goes on the panel frame, so it can be fitted at any point after the array is installed.",
          },
          {
            q: "Do the farm fields around Marana really bring more pigeons to rooftops?",
            a: "They do. Fields give pigeons a steady food source, and the Santa Cruz River corridor gives them water, so local flocks are larger than in a built out neighborhood. Rooftops near the fields, including parts of Gladden Farms, are the nearest raised shelter, which is why nesting calls cluster there.",
          },
          {
            q: "Our Marana home is new and still under the builder warranty. Does bird mesh affect it?",
            a: "The mesh clips to the panel frame and the racking rails. Nothing is drilled into the roof surface and nothing is screwed into the panels, so the roofing and panel warranties stay intact. That matters in Dove Mountain and Gladden Farms, where many arrays are only a year or two old. If your builder or HOA wants the method in writing before work starts, we can provide the spec sheet for the submittal.",
          },
          {
            q: "If my array gets proofed, do the pigeons just move to my neighbor's roof?",
            a: "Displaced birds do test nearby roofs for a few days, and an unproofed array on the same street is the usual landing spot. What they do not do is stay long if they cannot get under a panel anywhere on the street. Flock pressure drops as more homes on a street are sealed, which is why neighbors in the newer Marana phases often book together once the first home on the street is done.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Marana's newer subdivisions often sit closer to open desert and active construction than older Tucson-area neighborhoods, which means more airborne dust settling on panels between cleanings.",
        whyItMatters:
          `Marana is farm country that is also one of the fastest-growing towns in the region, and panels here collect from both directions at once. Marana incorporated in 1977 and has grown fast since; Dove Mountain and Gladden Farms, its two largest master-planned communities, both sit near ongoing new-home construction, which kicks up extra dust beyond the seasonal norm. <a href="/guides/solar-panel-cleaning-arizona/construction-dust-new-build-solar-panels/">How construction dust specifically affects new-build panels</a>.`,
        permitNote:
          `Marana is incorporated, so permits and inspections go through the Town of Marana rather than the county — a routine cleaning visit doesn't typically trigger either.`,
        whyDirty:
          "Marana's dust is agricultural as much as it is desert dust. The farm fields along the Santa Cruz plant, work, and harvest on a rotation, and each pass puts fine field dust into the air; the irrigation-district roads that serve those fields are mostly dirt, and traffic on them keeps the dust moving. Ag dust is finer than construction dust and carries organic material with it, so it settles into a film that clings rather than a loose layer that blows off. Neighborhoods downwind of active fields, including parts of Gladden Farms, can collect a visible coating in a single windy week.",
        faqs: [
          {
            q: "How often should I clean my solar panels in Marana?",
            a: `Twice a year for most homes: once before monsoon season and once after. Homes near active construction in Dove Mountain or Gladden Farms may need a third visit, since construction dust adds to the seasonal dust and the mineral spotting the rain leaves behind. <a href="/guides/solar-panel-cleaning-arizona/">Read the full cleaning guide</a>.`,
          },
          {
            q: "Does new-home construction nearby actually make a measurable difference?",
            a: `Yes — fresh grading and nearby framing work throw off noticeably more particulate than an established neighborhood, especially in the first year or two after a phase breaks ground.`,
          },
        ],
      },
    },
  },

  sahuarita: {
    jurisdiction: { type: "incorporated", authority: "Town of Sahuarita" },
    communities: ["Rancho Sahuarita", "Quail Creek", "Madera Highlands"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Sahuarita's mix of family subdivisions and age-restricted communities means we see two very different nesting patterns here — and both point to the same fix.",
        whyItMatters:
          `Sahuarita incorporated in 1994 and is one of the youngest towns in southern Arizona. Rancho Sahuarita, its original master-planned community, now has around 18,000 residents, and Quail Creek, a Robson-built 55+ community within town limits, adds a second HOA-governed pocket with its own architectural rules. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why the gap under a raised array is exactly what pigeons look for</a>. Sahuarita also hands pigeons the full triangle of food, water, and shelter within a short flight. Sahuarita Lake, the man-made lake at the center of Rancho Sahuarita, draws birds year-round; the pecan groves along the Santa Cruz River south of town are a standing food source; and the town's newer subdivisions offer street after street of identical tile roofs with raised arrays. Where those three overlap, which is most of Rancho Sahuarita and the streets around the lake, pigeon pressure is not a matter of if a flock finds an array but how early in the season it happens.`,
        permitNote:
          `Sahuarita is incorporated, so permits and inspections go through the Town of Sahuarita rather than the county.`,
        removalLocal:
          "When pigeons have been nesting under an array in Rancho Sahuarita or Quail Creek, we start with the cleanup, not the mesh. Droppings and nesting debris come off the tile roofs first, the area under the panels is sanitized, and only then do we seal the gap, all in the same visit. Sealing over an active nest just traps the mess against the roof, so the removal is what makes the proofing hold.",
        proofingLocal:
          "Most Sahuarita arrays sit on the same construction: single-story or two-story tract homes with concrete tile roofs and a standard raised racking gap, repeated across whole subdivisions in Rancho Sahuarita, Madera Highlands, and Quail Creek. That uniformity cuts both ways. The install itself is predictable, with the mesh following the tile profile around the full perimeter, but a flock working a street treats every identical roof as an option, so one unproofed array on a block tends to collect the birds the proofed roofs turned away. In Quail Creek, where rooflines sit low and arrays are easy to see from the street, the mesh still sits in the shadow line under the panels and stays hard to spot from the ground.",
        faqs: [
          {
            q: "Is Quail Creek's HOA process different from Rancho Sahuarita's?",
            a: `Yes — Quail Creek is a Robson-developed 55+ community with its own architectural review separate from Rancho Sahuarita's. Both are usually straightforward for bird mesh since it doesn't change how the roofline looks from the street. <a href="/guides/hoa-solar-panel-rules-arizona/bird-mesh-architectural-review/">What that review typically asks for</a>.`,
          },
          {
            q: "Does Madera Highlands have the same nesting issues as Rancho Sahuarita?",
            a: `Generally yes — panel height and roof pitch matter more than which subdivision you're in, which is why we inspect every roof individually rather than quoting off the community name alone.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Sahuarita?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "Does living near Sahuarita Lake make pigeons worse?",
            a: "Streets near the lake see steadier pressure, because the lake gives a flock water and open ground within a short flight of hundreds of similar roofs. Mesh does not change the lake; it removes your roof from the list of places that flock can nest, which is the half of the equation a homeowner controls.",
          },
          {
            q: "Our Rancho Sahuarita home is a newer build. Is proofing worth it this early?",
            a: "New arrays get found quickly in Sahuarita, often within the first nesting season or two, because the surrounding subdivisions already hold established flocks. Proofing a clean array is the simplest version of the job: no nest removal, no droppings baked onto new tile, and the gap is sealed before anything moves in.",
          },
          {
            q: "When is pigeon nesting season in Sahuarita?",
            a: `Pigeons breed through most of the year in southern Arizona, with the heaviest nesting from spring into early summer, and Sahuarita follows that pattern. The practical move is to proof before the spring build-up, while an array is still clean, rather than after a flock has settled in for the season. If birds are already under the panels, removal and proofing in the same visit still stops the cycle; it just starts with cleanup. <a href="/guides/pigeons-and-solar-panels/pigeon-nesting-season-tucson/">How nesting season builds through the year in the Tucson area</a>.`,
          },
          {
            q: "If my neighbors proof their panels, will their pigeons move onto my roof?",
            a: "Often, yes, at least for a while. A flock turned off a proofed roof in Rancho Sahuarita or Madera Highlands usually tests the nearest similar roofs first, and on streets where every home shares the same tile profile and racking gap, an unproofed array stands out as the open option. That displacement is one reason whole streets here tend to get proofed within a season or two of the first install on the block. Proofing your own array does not create the problem; it takes your roof off the list the flock is working through.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Sahuarita sits south of Tucson in one of the dustier stretches of the valley, which means panels here often need cleaning slightly more often than closer-in neighborhoods.",
        whyItMatters:
          `Sahuarita's master-planned communities spread along the Santa Cruz valley south of Tucson, where open farmland and desert sit close on every side. Sahuarita incorporated in 1994; Rancho Sahuarita (around 18,000 residents) and Quail Creek, a Robson-built 55+ community, are its two largest HOA-governed areas, and both see enough seasonal dust to justify a cleaning on each side of monsoon. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that dust actually costs you in output</a>.`,
        permitNote:
          `Sahuarita is incorporated, so permits and inspections go through the Town of Sahuarita rather than the county — a routine cleaning visit doesn't typically trigger either.`,
        whyDirty:
          "Sahuarita sits in the Santa Cruz River valley, and panels here collect more than desert dust. The pecan groves along the river south of town, among the largest in the country, put a fine pollen film on rooftops in spring, and open desert plus farm ground around Rancho Sahuarita and Quail Creek adds windblown dust the rest of the year. Monsoon rain then bakes that mix into mineral spotting as it dries. It builds gradually, so most homeowners notice the output loss on a utility bill before they ever see it on the glass.",
        faqs: [
          {
            q: "How often should panels be cleaned in Sahuarita?",
            a: `Twice a year for most homes — Quail Creek's single-level rooflines are usually quicker to access than Rancho Sahuarita's larger two-story builds. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Does pecan pollen mean Sahuarita panels need a spring cleaning?",
            a: "For many homes, yes. The pecan groves along the Santa Cruz put a fine pollen film on rooftops in spring, and shifting one of the two annual visits to late spring clears that film before the summer production peak. The rest of the year, the standard twice-a-year rhythm holds: the shifted spring visit plus one after monsoon season.",
          },
        ],
      },
    },
  },

  "green-valley": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: ["Canoa Ranch", "Las Campanas"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Many Green Valley homeowners spend the summer elsewhere, and the pigeons know it. A quiet, empty house with a raised array is an undisturbed nesting site for months, so the first sign of trouble is often what a returning resident finds on the driveway in the fall.",
        whyItMatters:
          `Green Valley itself has never incorporated — it's a cluster of 55+ communities managed largely through Green Valley Recreation's 13 shared facilities rather than a single town government. Canoa Ranch surrounds its own golf club on 480 acres, and Las Campanas, on the community's eastern side, is known for mature landscaping and single-level, retiree-focused homes — exactly the low roofline that makes a raised solar array such an easy nesting spot. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">Signs pigeons have already moved in under your panels</a>.`,
        permitNote:
          `Green Valley is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Green Valley's seasonal pattern makes removal the main event here. Homes that sit empty through the summer give a flock months of undisturbed occupation, so by the time a resident returns, the space under the array can hold established nests and a deep layer of droppings. In Canoa Ranch, Las Campanas, and the rest of the Green Valley communities, we clear out the nests and accumulated droppings first, sanitize the area underneath, and only then seal the gap with mesh, all in the same visit, so the birds come back to a space that is clean and closed.",
        proofingLocal:
          "Green Valley arrays usually sit over low, single level rooflines, so the sheltered gap is close to the eaves and easy for a flock to reach from nearby trees and golf course edges. That low profile also makes a careful perimeter check practical. The crew can inspect every panel edge, clear nesting material from the wiring, and fit the mesh in the shadow line without changing how the roof reads from the street. Seasonal occupancy changes the priority. A small opening left before summer is months of private access, so corners and short sides matter as much as the long downhill edge most homeowners notice first.",
        faqs: [
          {
            q: "Since Green Valley isn't an incorporated town, who handles permits?",
            a: `Pima County, not a town building department — Green Valley Recreation manages community facilities and HOA-style architectural rules for member communities, but permitting itself runs through the county. <a href="/guides/hoa-solar-panel-rules-arizona/bird-mesh-architectural-review/">What a typical architectural review checks for</a>.`,
          },
          {
            q: "Do Canoa Ranch and Las Campanas see the same level of pigeon activity?",
            a: `Both do, mainly because single-level rooflines are common in each — the low mounting height matters more than which community you're in. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why nesting behavior tracks roof height more than location</a>.`,
          },
          {
            q: "We leave Green Valley for the summer. When should the panels be proofed?",
            a: "Before you leave, if the schedule allows. Sealing a clean array prevents months of undisturbed nesting. If birds are already underneath, the nests and droppings should come out first and the mesh should go on in the same visit, so the house is not left with either an open gap or a sealed mess.",
          },
          {
            q: "Will bird mesh change how our Green Valley roof looks?",
            a: "Very little from the ground. The stainless mesh sits in the shadow line under the panel edges and clips to the frame or rails. It does not add a frame above the array or require drilling into the roof. Community architectural rules can still apply, so check yours before the visit.",
          },
          {
            q: "Do you remove pigeons or just install mesh in Green Valley?",
            a: "Both, in that order. Existing nests and droppings are removed, the area under the panels is sanitized, and then the gap is sealed. Mesh over an established mess would trap it against the roof and waste the main advantage of doing the work before another season away.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Green Valley's older, retirement-community housing stock tends to have lower, more walkable rooflines than Tucson's newer subdivisions — good news for access, less good news for how fast dust settles at that height.",
        whyItMatters:
          `Green Valley is a 55+ community built around golf, and its cleaning calendar turns on the summer storms: monsoon season here runs June 15 to September 30, with dust ahead of the storms and mineral spotting after them. Green Valley has never incorporated; it's managed largely through Green Valley Recreation's 13 shared facilities, and its two largest communities, Canoa Ranch (built around its own 480-acre golf club) and Las Campanas, both see enough dust turnover each season to justify cleaning on both sides of monsoon. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs you in output</a>.`,
        permitNote:
          `Green Valley is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically trigger either.`,
        whyDirty:
          "Green Valley panels collect two things most communities never deal with. Homes backing onto the Canoa Ranch and Las Campanas golf courses catch irrigation overspray and turf residue on the wind, a fine, sticky film that plain dust does not leave behind. And a large share of Green Valley homes sit empty for months at a time, panels unwashed and output unmonitored while seasonal residents are away, so whatever settles during monsoon season stays on the glass until someone comes home. By the time the winter residents return, the build-up is a season deep, not a month deep.",
        faqs: [
          {
            q: "How often should panels be cleaned in Green Valley?",
            a: `Twice a year for most homes — golf-course-adjacent homes in Canoa Ranch sometimes need an extra visit for turf and irrigation overspray. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Does living near Canoa Ranch's golf course change what panels need?",
            a: `It can — irrigation overspray and turf treatment residue add to normal dust build-up for homes directly adjacent to the course, which we account for when scheduling.`,
          },
        ],
      },
    },
  },

  vail: {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: ["Rocking K Ranch", "Del Webb at Rancho del Lago", "Del Webb at Rocking K"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Vail's acreage lots sit right up against preserved desert in Rocking K Ranch and the Del Webb communities, so there are simply more birds around each roof than in a built-out suburb, and a raised array is the best shelter on the lot.",
        whyItMatters:
          `Vail residents have voted down incorporation twice, most recently in 2023, so it stays unincorporated Pima County land even as it's grown fast. Rocking K Ranch, preserving 30% of its native desert in the master plan, and two separate Del Webb 55+ communities (Rancho del Lago and the newer Rocking K location) are driving most of that growth — and the preserved desert acreage right up against the built areas means more birds in the immediate area than a fully built-out suburb. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why pigeons choose the space under a panel in the first place</a>.`,
        permitNote:
          `Vail is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Del Webb at Rancho del Lago's lake and the golf-course water at Rocking K keep a resident flock fed and watered year-round, so nests under Vail arrays tend to be established colonies rather than a pair of birds that showed up last week. That makes cleanup the bigger half of the job here: nests and droppings cleared out, the space sanitized, and then the gap sealed, in one visit.",
        proofingLocal:
          "Vail mixes newer master planned streets with acreage and preserved desert, so one array may back onto open land while another sits inside a finished Del Webb neighborhood. The birds have water at Rancho del Lago and Rocking K, and they do not need a dense suburb to stay nearby. Mesh answers that by exclusion. After the underside is cleared, every panel edge is closed so the flock can remain in the desert without using the roof as shelter. Community architectural rules still need checking, but the fitted mesh sits under the panel line rather than adding a visible structure above it.",
        faqs: [
          {
            q: "Do I need HOA approval for bird mesh in Vail?",
            a: `Most Rocking K and Del Webb HOAs allow it since the mesh is barely visible from the ground, but architectural review is common in these communities — we can provide spec sheets if yours requires one. <a href="/guides/hoa-solar-panel-rules-arizona/hoa-approval-spec-sheet/">What to submit for approval</a>.`,
          },
          {
            q: "Does Vail have its own building department for permits?",
            a: `No — Vail residents have voted against incorporating twice, so Pima County handles permitting rather than a town government. Individual HOAs like Rocking K still run their own architectural review separately.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Vail?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "Why do Vail arrays end up with established colonies instead of just a pair of pigeons?",
            a: `The lake at Del Webb at Rancho del Lago and the golf course water at Rocking K keep a resident flock fed and watered all year, so by the time most Vail homeowners call, the birds under the array are an established colony with built up nests, not a pair that arrived last week. That is why the visit starts with a full clear out and sanitizing before any mesh goes on. <a href="/guides/pigeons-and-solar-panels/pigeon-nesting-season-tucson/">How nesting builds through the year in the Tucson area</a>.`,
          },
          {
            q: "If the preserved desert keeps birds around my Vail home, will mesh actually end the problem?",
            a: `Yes, because mesh works by exclusion, not by scaring birds off. Rocking K Ranch preserves 30 percent of its native desert, so pigeons will always be in the area, but a properly fitted barrier closes the gap under every panel edge and leaves the flock nowhere sheltered to nest on your roof. The birds stay in the desert. They just stop living under your array. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">What makes the space under a panel worth defending to a flock</a>.`,
          },
          {
            q: "Our Vail array is new. Is it too early to proof it?",
            a: "No. A new array has an open sheltered gap from the first day, and preserved desert plus community water keep birds in the area. Proofing before nesting starts can avoid the cleanup half of the job entirely, leaving only the measured mesh install.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Vail's newer subdivisions sit right up against preserved native desert, which means more windblown dust reaching panels than in a fully built-out, paved neighborhood.",
        whyItMatters:
          `Vail spreads across the Rincon Valley floor, where the neighborhoods end and open desert begins, sometimes at the same street. Vail has voted down incorporation twice, most recently in 2023; Rocking K Ranch preserves 30% of its native desert in the master plan, and that open desert edge right against the built neighborhoods means more dust exposure than a community with denser, more established landscaping. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that dust actually costs you in output</a>.`,
        permitNote:
          `Vail is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically trigger either.`,
        whyDirty:
          "Vail's dirt problem starts at the neighborhood's edge. Lots backing onto Rocking K's preserved desert have open ground right behind the fence line, and undeveloped phase land inside the newer communities means bare dirt sits close to finished homes. Wind moving across the Rincon Valley floor picks that dust up and drops it on the first rooftops it crosses, so edge lots collect noticeably more than interior ones. There is little mature landscaping yet to break the wind, and until the community fills in and greens up, the desert does most of the talking.",
        faqs: [
          {
            q: "How often should panels be cleaned in Vail?",
            a: `Twice a year for most homes; lots backing directly onto preserved desert in Rocking K may benefit from a third visit. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Does Vail have its own building department for cleaning visits?",
            a: `No — Pima County handles any permitting question, but routine cleaning doesn't typically require one either way.`,
          },
          {
            q: "Why do edge lots in Vail collect more dust than interior streets?",
            a: "Lots backing onto Rocking K preserved desert or undeveloped phase land have bare ground close to the fence line and little mature landscaping to break the wind. Dust crossing the Rincon Valley floor lands on those first rooftops, so edge homes may need a tighter schedule than interior ones.",
          },
        ],
      },
    },
  },

  "catalina-foothills": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: ["La Paloma", "Ventana Canyon", "Skyline Country Club"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Custom Foothills homes have larger, more varied roof geometry than a tract subdivision, and that cuts both ways: more sections of array, more sheltered corners, and more places for a nest to establish where it is never visible from the ground.",
        whyItMatters:
          `The Foothills is unincorporated Pima County, but its three best-known guard-gated communities each run their own tight architectural review: La Paloma (856 homes across ten sub-associations, centered on its country club), Ventana Canyon (custom and semi-custom homes against dramatic canyon scenery), and Skyline Country Club. Custom homes here often mean larger, more varied roof geometry — and more places for a nest to tuck in unnoticed. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">Signs pigeons are already using the space under your panels</a>. The canyon mouths add a second pressure that interior streets do not get. Sabino Creek and Bear Creek run out of the Santa Catalina canyons through the Foothills, and the riparian trees along those washes hold water, insects, and roosting cover even in the dry months. Pigeons work those corridors daily, and a custom home between a wash and open desert offers the one thing the corridor itself lacks: a raised, shaded, predator-proof shelf. Arrays on canyon-edge lots, and on streets that dead-end at a wash, tend to host nests earlier in the season and heavier than interior lots.`,
        permitNote:
          `Catalina Foothills is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Larger, more varied roofs in communities like La Paloma and Ventana Canyon leave more places for a nest to tuck in unnoticed, so the removal pass covers every array section, including second-story planes and garage or casita roofs that never show from the street. Canyon-side homes get an extra check along the wash-facing edge, where nesting usually starts. Droppings and debris come out, the underside is photographed clear, and only then does the mesh go on.",
        proofingLocal:
          "Foothills roofs mix construction types in a way tract homes rarely do: a custom home may carry tile on the main planes, flat foam sections over a garage or patio, and parapet edges on a modern addition, sometimes with array sections on two or three of them. Each type changes the install. On tile, the mesh follows the tile profile at the panel edge. On flat foam sections, arrays usually sit on raised racking, which leaves a taller, more open gap underneath, so the full perimeter gets sealed and the short sides get the same attention as the long ones. Multi-plane roofs also mean more corners and junctions, and corners are where a rushed install leaves the gap a pigeon needs. We measure and fit each section rather than treating the array as one rectangle.",
        faqs: [
          {
            q: "Do guard-gated Foothills communities need advance notice for a crew visit?",
            a: `Usually yes — La Paloma, Ventana Canyon, and Skyline Country Club all require gate clearance for contractors, so we coordinate access ahead of the appointment rather than showing up unannounced.`,
          },
          {
            q: "Do La Paloma, Ventana Canyon, or Skyline require HOA sign-off before mesh goes up?",
            a: `All three run tight architectural review, more so than a standard subdivision — we build the submittal into the timeline up front. <a href="/guides/hoa-solar-panel-rules-arizona/hoa-approval-spec-sheet/">What that submittal typically needs to include</a>.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Catalina Foothills?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "My Foothills home mixes flat foam sections with tile. Does the mesh work the same on both?",
            a: "Yes, but the fitting differs. Flat sections usually carry raised racking, so the gap under the array is taller and the mesh run is longer; on tile, the mesh follows the curved tile profile at the edge. Both mount to the panel frame, never to the roof surface, and both get the full perimeter sealed.",
          },
          {
            q: "We back onto a wash near Sabino Canyon. Does that change the nesting picture?",
            a: "It usually makes it stronger. Wash corridors give pigeons water, cover, and a daily travel route, and a raised array near the corridor is prime nesting habitat. Homes on wash or canyon-edge lots benefit most from proofing before the spring nesting peak, while there is nothing under the panels to remove yet.",
          },
          {
            q: "Our Foothills home has a casita and a separate garage array. Do all the sections need proofing?",
            a: "Yes. Proofing only the main roof array leaves the garage or casita array open, and birds displaced from the main roof usually move to the nearest unsealed section on the same property rather than leaving. Multi structure lots are common in La Paloma and Ventana Canyon, so the quote covers every array section on the property, and the removal pass checks each one, including sections that face the wash and never show from the street.",
          },
          {
            q: "When is the best time of year to proof a Foothills home?",
            a: "Late winter, before the spring nesting peak, is the simplest window: the array is usually clean, there are no active nests to clear, and the mesh goes on in a single visit. Homes on canyon edge and wash lots benefit most from that timing, because corridor birds start scouting nesting sites early. Proofing still works at any point in the year, but a mid season job starts with nest removal and cleanup before any mesh is fitted.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Custom Foothills homes often sit on larger, more exposed lots against the mountains — which means more direct dust and pollen exposure than a denser, tree-lined subdivision closer to the valley floor.",
        whyItMatters:
          `The Foothills sit at elevation against the front of the Santa Catalinas, above the valley floor, and the exposure that comes with that position is the story for panels here. The Foothills is unincorporated Pima County; La Paloma, Ventana Canyon, and Skyline Country Club are its three best-known guard-gated communities, and their mountain-facing lots tend to catch more windblown dust than homes further down the valley. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs in output</a>.`,
        permitNote:
          `Catalina Foothills is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically trigger either.`,
        whyDirty:
          "The Foothills get their grime from the mountains themselves. Storm runoff and wind wash dust and pollen down out of the Catalina canyons and across the lots below, and the decomposed granite that covers Foothills driveways, paths, and landscaping grinds into a fine grit that the wind lifts onto rooftops. Pollen loads also run heavier at this elevation near the mountain front, where the desert vegetation is denser than on the valley floor. The result is a gritty, cemented film rather than loose dust, and it builds fastest on the exposed, mountain-facing lots in La Paloma, Ventana Canyon, and Skyline.",
        faqs: [
          {
            q: "How often should I clean my solar panels in Catalina Foothills?",
            a: `Twice a year for most homes: once before monsoon season and once after. Exposed, mountain-adjacent lots in La Paloma or Ventana Canyon may need a third visit, since they catch more windblown dust. Dust builds up ahead of the storms, and the rain leaves mineral spotting as it dries. <a href="/guides/solar-panel-cleaning-arizona/">Read the full cleaning guide</a>.`,
          },
          {
            q: "Do guard-gated Foothills communities need advance notice for a cleaning visit?",
            a: `Same as any service call — La Paloma, Ventana Canyon, and Skyline Country Club all require gate clearance, so we coordinate access ahead of time rather than showing up unannounced.`,
          },
        ],
      },
    },
  },

  "south-tucson": {
    jurisdiction: { type: "incorporated", authority: "City of South Tucson" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "South Tucson's older, denser housing stock means arrays here are often mounted lower and closer to the roofline than in the master-planned suburbs further out — which changes how a nest tends to form, not whether one does.",
        whyItMatters:
          `South Tucson is its own city — incorporated in 1936 specifically to avoid annexation by Tucson, and still just 1.2 square miles, entirely surrounded by Tucson on all sides. It runs its own mayor, council, police, and fire department despite the small footprint, though it shares Tucson's utilities and schools. Housing here skews older and denser than the master-planned suburbs further out, with less roof variety but tighter eaves — exactly the kind of gap pigeons look for. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why pigeons choose the space under a panel in the first place</a>.`,
        permitNote:
          `South Tucson is incorporated, so permits and inspections go through the City of South Tucson rather than the county.`,
        removalLocal:
          "Arrays in South Tucson often sit lower and tighter to the roofline than in the master-planned suburbs, on older, denser homes with snug eaves. That smaller void packs nests and droppings in densely, so removal here is deliberate work: we clear the nesting material and droppings out of the tight space, sanitize the area under the panels, and then fit the mesh to the lower mounting height. Skipping the cleanup and sealing over the mess just traps it against the roof, so the clear-out always comes first.",
        proofingLocal:
          "South Tucson roofs are generally older, lower, and closer together than the outer subdivisions. A tight gap under the panels can pack nesting material densely, and snug eaves leave less room to work than a tall raised array. That changes the cleanup more than the principle. Material has to come out before mesh is fitted to the actual mounting height, and every edge needs checking because the next roof is only a few feet away. In a 1.2 square mile city, one open array can become the local flock's reliable shelter very quickly.",
        faqs: [
          {
            q: "Does South Tucson's small size mean it doesn't have its own permit process?",
            a: `It still does — South Tucson has run its own city government since 1936 despite being only 1.2 square miles, so permitting is separate from the City of Tucson even though the two are seamlessly adjacent.`,
          },
          {
            q: "Does South Tucson's older housing stock change how mesh gets installed?",
            a: `Sometimes — older, lower-slung roofs and tighter eave gaps need a slightly different mesh fit than a newer subdivision roof, which is why we inspect before quoting rather than pricing blind. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">How roof type affects nesting risk</a>.`,
          },
          {
            q: "My neighbor's roof is only a few feet away. Does proofing mine still work?",
            a: `Yes. South Tucson packs a lot of homes into 1.2 square miles, so a flock that loses one array will often try another roof on the same block. That does not reopen yours. The mesh closes the gap around your panels, and pigeons cannot nest in a space they cannot get into. You do not need the house next door to proof at the same time, although an unproofed array nearby is a good reason not to leave yours open for another season.`,
          },
          {
            q: "How can I tell from the ground whether pigeons are under my panels?",
            a: `Low rooflines make South Tucson easier to check than most of the metro. Look for droppings streaking down below the eave, and listen for cooing or shuffling above the ceiling in the morning. One pigeon passing through means little. The same birds using the same edge of the array day after day usually means a nest is already started. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">The signs worth acting on</a>.`,
          },
          {
            q: "Does a low South Tucson array make cleanup harder?",
            a: "It can make the work more deliberate. A tight void packs nests and droppings densely and leaves less hand room than a taller rack. The material still needs to come out before mesh is fitted, because sealing over it traps the mess against the roof.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "South Tucson's compact, established neighborhoods tend to have lower rooflines than newer subdivisions — easier access for a cleaning crew, but also panels sitting closer to street-level dust and traffic residue.",
        whyItMatters:
          `South Tucson is the densest patch of the metro: a tight street grid, older homes, and low rooflines inside just 1.2 square miles entirely surrounded by Tucson. South Tucson is its own incorporated city, just 1.2 square miles and entirely surrounded by Tucson, with an older, denser housing stock than the outer suburbs — which means panels here often sit closer to street-level dust and vehicle exhaust residue than in a more spread-out neighborhood. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs in output</a>.`,
        permitNote:
          `South Tucson has run its own city government since 1936 despite its size, so permitting is separate from the City of Tucson — though a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "South Tucson's panels sit closer to the street than almost anywhere else we clean. The street grid is dense, the homes are older, and rooflines run low, so traffic residue and road dust settle on glass that is only a story or so above the pavement. Many of these roofs are flat or low-pitch, and a shallow angle holds grime instead of shedding it: dust that would blow or wash off a steep roof just sits and bakes. Add the general dust of a built-up urban neighborhood and panels here film over steadily, in every season.",
        faqs: [
          {
            q: "How often should panels be cleaned in South Tucson?",
            a: `Twice a year for most homes — busier streets may warrant a slightly tighter schedule. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Does South Tucson's older housing stock make panels harder to access for cleaning?",
            a: `Usually the opposite — lower, simpler rooflines are typically quicker and easier to work on than a taller custom home further out.`,
          },
          {
            q: "Why do low South Tucson panels film over between monsoons?",
            a: "They sit close to street dust and traffic residue, and flat or low pitch glass holds grime instead of shedding it. That is why buildup here can continue in dry months rather than waiting for monsoon dust and mineral spotting.",
          },
        ],
      },
    },
  },

  "casas-adobes": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Bigger lots in Casas Adobes usually mean bigger roofs — and bigger arrays give pigeons more sheltered edge to work with.",
        whyItMatters:
          `Casas Adobes has stayed unincorporated since developer Sam Nanini began building its original subdivisions in the mid-1950s. Lots here often run over an acre — larger than almost anywhere else in the Tucson area — which usually means bigger roofs and larger panel arrays than a standard suburban lot, and more perimeter for nesting material to collect along. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why array size changes the nesting picture</a>. Roof variety is the other Casas Adobes factor: Nanini-era 1950s burnt adobe and ranch roofs sit streets away from modern tile, and the mounting hardware spans the same seventy-year range, which is why mesh fit here is measured roof by roof instead of assumed from the neighborhood.`,
        permitNote:
          `Casas Adobes is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "On the larger Casas Adobes lots, bigger arrays mean more perimeter where nesting material can collect, and split roof planes can hide pockets that are invisible from the driveway. The crew clears nests and droppings from each section, checks around wiring and rail ends, sanitizes the underside, and then seals the whole system. On an older Nanini era home, that inspection also confirms how the mesh can clip to the existing hardware without drilling into the roof.",
        proofingLocal:
          "Casas Adobes resists a standard setup. Acre plus lots can carry larger arrays, while Nanini era ranch homes sit near later houses with different roofs and mounting hardware. A long perimeter creates more corners, rail ends, and changes in roof plane where a loose fit can leave an entrance. The work starts with measuring the array as built, not estimating from lot size or panel count alone. Mesh is then clipped to the panel frame or rails around the full perimeter. That roof by roof approach is slower to quote, but it is what keeps an older or unusually large system from getting a generic fit.",
        faqs: [
          {
            q: "Do larger Casas Adobes lots mean a bigger panel array to service?",
            a: `Often, yes — acre-plus lots here tend to have larger roof areas and correspondingly bigger arrays, which is exactly the kind of detail that changes a quote from a flat per-panel guess to something accurate.`,
          },
          {
            q: "Does an older, mid-century Casas Adobes home need a different mesh install?",
            a: `It can — homes built since the Nanini-era subdivisions of the 1950s span a wide range of roof ages and mounting hardware, which is why we inspect in person before quoting. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">How roof age affects mesh fit</a>.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Casas Adobes?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "Why can two Casas Adobes arrays with the same panel count need different mesh work?",
            a: "Panel count does not describe the perimeter. Arrays can be split across roof planes, mounted on different hardware, or shaped around the roof. Casas Adobes also spans Nanini era homes and later construction. The quote should follow the measured edges, access, and cleanup found at the house.",
          },
          {
            q: "Can mesh be fitted without drilling into an older Casas Adobes roof?",
            a: "Yes. The mesh clips to the panel frame or mounting rails, not through the roof surface. An inspection still matters on older systems because rail position and hardware condition determine exactly how the barrier is secured around each edge.",
          },
          {
            q: "Do big lots in Casas Adobes keep pigeons away from the array?",
            a: "Not reliably. More space can mean a larger roof and more sheltered perimeter, and pigeons range well beyond one property. The deciding factor is whether the gap under the panels is open, not how far the next house sits from yours.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Larger Casas Adobes lots mean larger arrays — which means more square footage of glass collecting dust between visits.",
        whyItMatters:
          `Casas Adobes is acre-plus lots and mature landscaping, some of the largest residential parcels in the Tucson area, and its panels sit under big, established desert trees. Casas Adobes has stayed unincorporated since developer Sam Nanini began building its original subdivisions in the mid-1950s, and its acre-plus lots — some of the largest in the Tucson area — typically carry bigger arrays that take longer to clean but also show a more noticeable output recovery afterward. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs in output</a>.`,
        permitNote:
          `Casas Adobes is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "Casas Adobes lots often run over an acre, which usually means bigger roofs and larger panel arrays. More glass collects more dust, and monsoon season, June 15 through September 30, adds heavy dust ahead of the storms and mineral spotting from the rain. Larger arrays take longer to clean but also show a more noticeable output recovery afterward. Dust and pollen build up slowly enough that most homeowners only spot the loss in their monitoring app or on a utility bill.",
        faqs: [
          {
            q: "How often should I clean my solar panels in Casas Adobes?",
            a: `Twice a year for most homes: once before monsoon season and once after. Heavy dust arrives ahead of the storms, and the rain leaves mineral spotting behind. On the bigger arrays common on Casas Adobes lots, the crew works the array in sections with deionized water and checks output as they go, so a large system gets the same finish as a small one. <a href="/guides/solar-panel-cleaning-arizona/">See the full cleaning guide</a>.`,
          },
          {
            q: "How do I know a cleaning actually recovered output on a large array?",
            a: "Compare your monitoring app before and after the visit, on similar clear days. A soiled array shows a slow, even dip across all panels, and a good cleaning brings that line back up within a day or two of comparable sun. The crew checks output as part of the visit, so you are not left guessing whether the wash did anything.",
          },
        ],
      },
    },
  },

  "flowing-wells": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Flowing Wells' mix of housing ages means no two roofs here look quite the same — which matters more for a clean mesh install than almost anything else.",
        whyItMatters:
          `Flowing Wells grew out of a former ranch turned suburb during the mid-century housing boom, and it shows: homes here date from every decade since the 1950s, a mix of standard single-family houses and mobile/manufactured homes rather than one uniform subdivision era. That range of roof types and mounting hardware is exactly why we inspect before quoting rather than pricing off a flat rate. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">Why nesting risk depends on roof type as much as location</a>.`,
        permitNote:
          `Flowing Wells is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        proofingLocal:
          "Flowing Wells changes from block to block. Mid century houses, later subdivisions, and manufactured homes can put similar panels over very different pitches, roof surfaces, and mounting hardware. A shallow roof may leave a lower working gap, while older racking can sit less evenly than a recent install. The mesh has to follow those real conditions instead of forcing one straight line around the array. Inspecting first also shows where nesting material has collected against wiring or at a low edge, so cleanup and fit are planned for that roof rather than the neighborhood average.",
        removalLocal:
          "Flowing Wells cleanup depends on what the inspection finds under that particular roof. Older racking and shallow manufactured home roofs can leave a tight, uneven void where nesting material packs against wiring and low edges. The nests and droppings come out first, the space is sanitized, and the mesh is fitted to the actual rails in the same visit. Skipping cleanup would trap the mess in the least accessible part of the system.",
        faqs: [
          {
            q: "Does an older roof or a manufactured home change how mesh is installed?",
            a: `It can — older mounting hardware and manufactured-home roof structures sometimes need a slightly different mesh fit than a newer standard subdivision roof, which is exactly why we inspect before quoting rather than pricing blind.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Flowing Wells?",
            a: "We do both, in that order. Existing nests and droppings come out first, the area under the panels is sanitized, and then we seal the gap with mesh. Removal without sealing fails because the birds come straight back to a space they already know, and sealing without cleanup leaves the mess trapped against your roof.",
          },
          {
            q: "Do I need a Pima County permit to have bird mesh installed in Flowing Wells?",
            a: "Usually not. The mesh clips to the panel frame and mounting rails rather than the roof structure itself, so it is not a structural change. Flowing Wells is unincorporated, so anything that did need a permit would route through Pima County, but a standard mesh install on an existing array normally does not.",
          },
          {
            q: "When do Flowing Wells homeowners usually spot nesting starting?",
            a: `Spring is the peak, when pairs look for a sheltered spot to raise young, but Tucson area pigeons breed through much of the year, so a new array can be found in any season. The early signs are droppings on the driveway below the array edge, feathers and nesting material washing off the roof, and birds coming and going from the same spot under the panels. <a href="/guides/pigeons-and-solar-panels/pigeon-nesting-season-tucson/">How nesting season runs in Tucson, month by month</a>.`,
          },
          {
            q: "Can mesh be installed on a manufactured home in Flowing Wells?",
            a: "Often, yes, after the roof and mounting hardware are inspected. Lower pitch and manufactured home structures can change access and the way the barrier is clipped to the rails. The answer depends on the actual system, which is why this is not quoted blind from the address alone.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Flowing Wells' mix of decades-old and newer homes means cleaning access varies more block to block here than in a single-era subdivision.",
        whyItMatters:
          `Flowing Wells is mixed-era housing all the way down: mid-century houses, later subdivisions, and manufactured homes sharing the same streets. Flowing Wells grew out of a former ranch turned suburb during the mid-century housing boom, and homes here date from every decade since the 1950s — a mix of standard single-family houses and manufactured homes with different roof pitches and mounting setups, which affects how quickly dust collects and how the crew accesses the array. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up costs in output regardless of roof type</a>.`,
        permitNote:
          `Flowing Wells is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "Roof pitch is the quiet variable in Flowing Wells. A lot of the housing here, mid-century homes and manufactured homes alike, sits under lower-pitch roofs, and dust behaves differently on a shallow roof: it settles and stays, instead of blowing off or washing down the way it does on a steep pitch. The neighborhood is also mixed-era from street to street, so one block of 1960s ranch homes and the next block of manufactured homes collect dirt at different rates. There is no single cleaning rhythm that fits the whole area, which is why we judge it roof by roof.",
        faqs: [
          {
            q: "How often should panels be cleaned in Flowing Wells?",
            a: `Twice a year for most homes. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Does a manufactured home's roof change how cleaning is done?",
            a: `Sometimes — lower-pitch manufactured-home roofs can actually be quicker to access than a steep standard-subdivision roof, which we account for when scheduling.`,
          },
          {
            q: "Why do neighboring Flowing Wells homes need different cleaning schedules?",
            a: "Pitch and housing era change the result. Dust stays longer on shallow mid century and manufactured home roofs than on steeper later roofs, where wind and rain shed more of it. The useful schedule follows your roof and monitoring, not one rhythm for the whole area.",
          },
        ],
      },
    },
  },

  "tanque-verde": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Tanque Verde's big, spread-out lots come with more outbuildings and barn-style roofs than a typical subdivision — and pigeons treat those the same way they treat a solar array.",
        whyItMatters:
          `Tanque Verde is horse country — large lots, custom homes, and a working ranching history going back to Tanque Verde Ranch's founding in 1868, on the east side of town near Saguaro National Park's Rincon Mountain District. Barns, stables, and other outbuildings common on these larger properties give pigeons more nearby roosting options, which often means a bigger, more established flock finds its way to the solar array too. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">How to tell if pigeons are already established under your panels</a>.`,
        permitNote:
          `Tanque Verde is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Water is what holds a flock in Tanque Verde. Stock troughs, horse waterers, and Tanque Verde Creek give pigeons everything they need within a short flight of most arrays, so the birds under a panel here are usually established residents, not passersby. Cleanup is the long part of the visit: nests and accumulated droppings come out first, the area is sanitized, and then we seal the gap so the flock has to move on.",
        proofingLocal:
          "Tanque Verde properties often give pigeons several roofs to choose from. The house array may be the most sheltered spot, while barns, stables, and other outbuildings keep the flock based nearby. Proofing the panels does not require pretending those buildings are going away. The array is cleared and closed as its own structure, with the full perimeter checked because birds already using the property will test the edges. Large lots can also mean larger systems and longer runs of mesh. Measuring the actual perimeter matters more here than applying a standard suburban assumption.",
        faqs: [
          {
            q: "Do larger Tanque Verde properties need more mesh than a standard house?",
            a: `Usually, yes — bigger roofs and larger arrays mean more linear footage of mesh, which is why we quote by measuring the actual install rather than a flat per-home rate.`,
          },
          {
            q: "Do nearby barns or stables make pigeon problems worse under solar panels?",
            a: `Often, yes — outbuildings give pigeons a nearby home base, which tends to mean a more established, harder-to-discourage flock finds the array too. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">What draws pigeons to the space under a panel in the first place</a>.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in Tanque Verde?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "If pigeons also use our barn, will proofing the solar panels help?",
            a: "Yes. The barn may keep birds on the property, but it does not give them a route under a properly sealed array. Cleanup and mesh protect the panels and roof even when outbuildings remain part of the landscape.",
          },
          {
            q: "Does a large Tanque Verde array need the short sides sealed too?",
            a: "Yes. Pigeons use whichever edge is open, and a long downhill barrier does not compensate for a gap at a corner or short side. The full perimeter is measured and closed after nesting material and droppings are removed.",
          },
          {
            q: "Why is a Tanque Verde quote measured instead of priced by the home?",
            a: "Lot size is a poor substitute for the work. Array perimeter, roof access, mounting height, and the amount of established nesting all change the visit. Measuring those details gives a quote tied to your system rather than a standard subdivision guess.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Unpaved roads and larger acreage are the norm in Tanque Verde — and both mean more dust reaching your panels between cleanings than a paved subdivision sees.",
        whyItMatters:
          `On the east side of town, Tanque Verde's large lots run along Tanque Verde Wash, in open country under the Rincon Mountains. Tanque Verde is horse country, with a working ranching history going back to Tanque Verde Ranch's founding in 1868, and many of its large-acreage properties sit on unpaved or lightly paved roads near Saguaro National Park's Rincon Mountain District — both factors that add dust beyond the seasonal norm. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs in output</a>.`,
        permitNote:
          `Tanque Verde is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "When Tanque Verde Wash runs during monsoon storms, it leaves more than water behind. Storm flow churns up fine silt, and as the wash settles and dries, that silt goes airborne and lands on nearby rooftops as a pale film that coats panels evenly. Horse-property dust adds a grittier component on top of it, hay and arena footing ground fine and carried by the same winds. Together, panels here can collect more between cleanings than panels on a paved street, and the lost output shows up slowly, a little at a time.",
        faqs: [
          {
            q: "How often should I clean my solar panels in Tanque Verde?",
            a: `Twice a year is the baseline: once before monsoon season and once after. Homes on unpaved roads or larger acreage tend to collect dust faster, so some Tanque Verde properties may want a third visit. Dust arrives ahead of the storms, and the rain leaves mineral spotting as it dries. <a href="/guides/solar-panel-cleaning-arizona/">Read the full cleaning guide</a>.`,
          },
          {
            q: "Do larger, unpaved-road properties in Tanque Verde need more frequent cleaning?",
            a: `Generally yes — homes on unpaved roads or larger acreage tend to accumulate dust faster over the course of a year than panels closer to paved, developed streets. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule as a baseline</a>.`,
          },
          {
            q: "Does horse-property dust (hay, arena footing) affect panels differently than street dust?",
            a: `It can add a gritty component beyond typical desert dust, which is part of why we inspect before every wash rather than running a one-size routine.`,
          },
        ],
      },
    },
  },

  "rita-ranch": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Rita Ranch's uniform, master-planned rooflines mean pigeon problems tend to show up on a predictable pattern here — which makes them easier to catch early.",
        whyItMatters:
          `Rita Ranch is a roughly 3,000-lot master-planned community developed in the early 1990s on the southeast edge of Tucson, bordering Vail and Corona de Tucson. It's home to a lot of Davis-Monthan Air Force Base families and sits within the Vail School District. The community's relatively uniform housing stock and roof style, built in a single era, means most nesting issues here follow the same pattern from house to house. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">What that typical pattern looks like</a>.`,
        permitNote:
          `Rita Ranch is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Rita Ranch is home to a lot of Davis-Monthan families, and homes here can sit empty through deployments and long TDYs. An unwatched array gives pigeons months to establish nests unnoticed, so the first job on a return is often a full clear-out: nests and droppings removed, the area under the panels sanitized, and then the gap sealed with mesh in the same visit. Once it is sealed, the array can sit through the next absence without the problem rebuilding.",
        proofingLocal:
          "Rita Ranch was built in a fairly consistent early 1990s pattern, and that uniformity shows up under the panels. Similar rooflines and raised gaps make the likely entry edges easier to predict, but they also make the next house an obvious substitute when one array is sealed. The practical response is a complete perimeter, including short sides and corners that are hard to see from the driveway. For Davis-Monthan families whose homes may sit empty, that complete fit matters more than a quick patch at the edge where birds were first noticed.",
        faqs: [
          {
            q: "Does Rita Ranch's HOA have its own architectural review?",
            a: `Yes, typical for a master-planned community this size — bird mesh installs are usually straightforward since they don't change how the roofline looks from the street, but we can provide documentation if a submittal is needed. <a href="/guides/hoa-solar-panel-rules-arizona/hoa-approval-spec-sheet/">What that documentation typically covers</a>.`,
          },
          {
            q: "Since Rita Ranch homes are mostly the same era, do they all need the same mesh setup?",
            a: `Close to it — early-1990s tract construction here is fairly consistent, which is part of why jobs in Rita Ranch tend to be quick, predictable installs.`,
          },
          {
            q: "We are a Davis-Monthan family and the house will sit empty for months. Should we proof before we leave or after we get back?",
            a: "Before, if you can. A sealed array can sit through a deployment or a long TDY without anything rebuilding underneath it. If the birds are already in when you leave, months unwatched gives them time to pack nests and droppings in deep, and the first job back becomes a full clear-out before the mesh can go on. Proofing first turns the return into a non-event.",
          },
          {
            q: "My neighbor just had their panels proofed. Will their pigeons move onto my roof?",
            a: `They often try. A flock pushed off one array looks for the nearest similar shelter, and Rita Ranch rooflines are uniform enough that the house next door is usually a close match. It does not always happen, but the weeks right after a neighbor proofs are a good time to check under your own panels for early signs. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">The early signs to look for</a>.`,
          },
          {
            q: "Will bird mesh stand out on a uniform Rita Ranch roofline?",
            a: "Usually not. It sits in the shadow under the panel edges and clips to the frame or rails, with no structure added above the array. Rita Ranch architectural review can still ask for documentation, and the spec sheet can be provided if your association requires it.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Rita Ranch sits on Tucson's southeast edge, close enough to open desert that dust builds up a bit faster here than in more established, tree-lined parts of the city.",
        whyItMatters:
          `Rita Ranch's uniform rooflines make it one of the most predictable cleaning stops in the metro, but its position matters more than its floor plans. Rita Ranch is a roughly 3,000-lot master-planned community developed in the early 1990s on the southeast edge of Tucson, bordering Vail and Corona de Tucson — an area still close enough to open desert on its outer edges that dust exposure runs a bit higher than in more established, landscaped neighborhoods. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that exposure actually costs in output</a>.`,
        permitNote:
          `Rita Ranch is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "Rita Ranch is a finished master plan surrounded by unfinished ground. Undeveloped lots inside the community and open desert along its outer edge mean blowing dust reaches most rooftops with no landscaped buffer in between: no mature trees, no greenbelt, just bare dirt upwind. The community's uniform early-1990s rooflines all sit at about the same height and pitch, so the dust lands evenly, street after street. Homes on the desert-facing edge collect the most, but even interior streets see a steady film build between cleanings.",
        faqs: [
          {
            q: "How often should panels be cleaned in Rita Ranch?",
            a: `Twice a year for most homes; lots on the community's outer, desert-adjacent edge may benefit from a third visit. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Since most Rita Ranch homes are the same era, does cleaning take the same amount of time everywhere?",
            a: `Mostly, yes — the community's relatively uniform early-1990s roof style means visits here tend to be quick and predictable.`,
          },
          {
            q: "Why does Rita Ranch dust build evenly from street to street?",
            a: "The early 1990s rooflines sit at similar heights and pitches, while undeveloped lots and open desert leave little landscaped buffer. Desert facing homes collect the most, but interior streets still receive a steady film between visits.",
          },
        ],
      },
    },
  },

  "corona-de-tucson": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Corona de Tucson's rapid growth means a lot of newer solar installs going up every year — and newer racking is exactly the kind of gap pigeons look for first.",
        whyItMatters:
          `Corona de Tucson has grown explosively — from 813 residents in 2000 to over 9,000 by 2020 — while staying a quiet, rural-feeling community in the Santa Rita Mountain foothills, represented by the Corona de Tucson Community Alliance rather than a town government. That pace of new construction means a steady supply of freshly-installed arrays, and a new array offers the same clean, undisturbed gap under the panels from day one, which is all a nesting pair is looking for. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why the gap under a new array draws nesting pigeons</a>.`,
        permitNote:
          `Corona de Tucson is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Most Corona de Tucson arrays are new, on homes in their first years in the Santa Rita foothills, and if birds find the gap before the first nesting season ends, the cleanup is worth doing properly. We remove whatever nesting material and droppings have collected, sanitize the area under the panels, and seal the gap with mesh in the same visit. On a new build the goal is to close the space before a flock treats it as an established site, because clearing out a small start is simpler than clearing out a colony later.",
        proofingLocal:
          "Corona de Tucson has added thousands of homes since 2000, so many arrays are still in their first years and many streets are still filling in. New racking leaves a clean sheltered gap from day one. Pigeons do not need an old roof or a mature neighborhood, only access and time. Early proofing is usually simpler because there may be little or no nesting material to remove, but the fit still has to cover the full perimeter. Waiting until droppings appear turns a prevention job into cleanup first, then the same mesh work afterward.",
        faqs: [
          {
            q: "Is Corona de Tucson's rapid growth changing what solar setups look like there?",
            a: `Yes — newer construction here tends to come with newer racking and larger arrays than the area's older ranch-style homes, so we size the quote to your specific roof rather than a flat estimate either way.`,
          },
          {
            q: "Should a brand-new Corona de Tucson install get mesh proactively, before pigeons show up?",
            a: `It's worth considering. Mesh installed at move-in is a single, straightforward job on a clean array, while waiting means removing an established nest and cleaning up after it before the gap can be sealed. <a href="/guides/pigeons-and-solar-panels/pigeon-damage-cost/">What goes into pigeon damage and cleanup work</a>.`,
          },
          {
            q: "My home is in a newer phase. How soon can pigeons find a new array?",
            a: `Sooner than most owners expect. Corona de Tucson went from 813 residents in 2000 to over 9,000 by 2020, and every new phase adds clean arrays with an open gap underneath. Pigeons already working the Santa Rita foothills do not need the neighborhood to mature before they check a roof. If birds are landing on your array in the first months after install, treat that as the early warning it is. <a href="/guides/pigeons-and-solar-panels/pigeon-nesting-season-tucson/">When nesting pressure peaks in Tucson</a>.`,
          },
          {
            q: "Does living in unincorporated Corona de Tucson change the proofing job?",
            a: `Not the work on the roof. Corona de Tucson has no town government, so Pima County handles permits and inspections here. Your array still gets an inspection before a quote, starting with mounting height and the size of the gap. We also check whether nesting material has to come out before mesh goes on. Newer racking usually makes for a clean fit, while older ranch-style homes can need a little more adjustment where the roofline is less even.`,
          },
          {
            q: "What changes if we wait a year to proof a new Corona de Tucson array?",
            a: "The mesh work is similar, but cleanup may not be. A flock that finds the gap can add nests and droppings through much of the year. Early proofing is prevention. Later proofing starts with removing what accumulated, sanitizing, and then closing the same perimeter.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Corona de Tucson's rapid, ongoing construction means more dust from grading and new-home building than an established, fully built-out neighborhood.",
        whyItMatters:
          `Corona de Tucson is one of the fastest-growing corners of Pima County, a quiet community in the Santa Rita foothills that has added thousands of homes in two decades. Corona de Tucson has grown explosively — from 813 residents in 2000 to over 9,000 by 2020 — and that pace of new construction in the Santa Rita Mountain foothills adds fresh grading dust on top of the seasonal norm, especially for homes near an active building phase. <a href="/guides/solar-panel-cleaning-arizona/construction-dust-new-build-solar-panels/">How construction dust specifically affects new-build panels</a>.`,
        permitNote:
          `Corona de Tucson is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "In Corona de Tucson, what is on your panels depends on which phase of construction you live near. Freshly graded lots throw coarse dust before streets are even paved. Once framing and stucco work starts, the dust gets finer and travels further. A home two streets from the active phase collects a different load than one inside it, and the load changes as the building moves. Until a phase is fully built out and landscaped, its panels are effectively downwind of a job site, which is why cleaning frequency here is set by distance from the work, not just by the calendar.",
        faqs: [
          {
            q: "Is Corona de Tucson's rapid growth changing how often panels need cleaning?",
            a: `Yes — homes near active new-construction phases typically need cleaning more often than the area's older, established ranch-style homes. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule as a baseline</a>.`,
          },
          {
            q: "Should a brand-new Corona de Tucson install get its first cleaning sooner than the standard schedule?",
            a: `Often yes, if the home is near an active construction phase — fresh grading dust can build up faster than the twice-a-year norm accounts for.`,
          },
        ],
      },
    },
  },

  saddlebrooke: {
    jurisdiction: { type: "unincorporated", authority: "Pinal County (SaddleBrooke Community Association)" },
    communities: ["SaddleBrooke", "SaddleBrooke Ranch"],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "SaddleBrooke's single-level, age-restricted homes tend to have lower rooflines than a two-story family subdivision — which makes for both easier nesting access for pigeons and easier mesh access for us.",
        whyItMatters:
          `SaddleBrooke is a 55+ age-restricted community in the Santa Catalina Mountain foothills near Oracle, developed by Robson Communities, with SaddleBrooke Ranch as a newer, separate age-restricted Robson community nearby. The single-level roof style common to both communities creates a shorter, more uniform gap under the array than a mixed-height subdivision — consistent enough that most installs here follow a predictable pattern. <a href="/guides/pigeons-and-solar-panels/signs-of-pigeons-under-solar-panels/">What that typical nesting pattern looks like</a>.`,
        permitNote:
          `SaddleBrooke is unincorporated, so permits and inspections go through Pinal County (with architectural review handled separately by the SaddleBrooke Community Association) rather than a local town government.`,
        removalLocal:
          "SaddleBrooke's golf courses and community lakes, in both SaddleBrooke and SaddleBrooke Ranch, keep a resident flock fed and watered on site all year. Nests under arrays here are usually established colonies by the time anyone notices them, which is why removal and sanitizing come first: we clear the nests and droppings out, clean the space under the panels, and then seal the gap in the same visit.",
        proofingLocal:
          "SaddleBrooke and SaddleBrooke Ranch share a predictable housing pattern, with single level homes and a fairly uniform raised gap under most arrays. Predictable does not mean identical. Architectural review is separate in the two communities, and the mesh still has to be measured against the actual rails, roof surface, and panel edges at the house. The golf courses and community lakes keep birds nearby through the year, so the useful test is not whether pigeons visit the neighborhood. It is whether every route under the array is closed after the nests and droppings come out.",
        faqs: [
          {
            q: "Is SaddleBrooke's HOA architectural review stricter than other 55+ communities?",
            a: `It tends to be more thorough than average for an age-restricted community, so we build the HOA submittal into the timeline up front rather than treating it as an afterthought. <a href="/guides/hoa-solar-panel-rules-arizona/hoa-approval-spec-sheet/">What a typical submittal package includes</a>.`,
          },
          {
            q: "Does SaddleBrooke Ranch have the same HOA process as the original SaddleBrooke community?",
            a: `They're separate associations with their own architectural review, though both are Robson-developed and generally straightforward for bird mesh once the paperwork is submitted.`,
          },
          {
            q: "Do you remove pigeons or just install mesh in SaddleBrooke?",
            a: "We remove existing nests and droppings, then seal the gap with mesh so pigeons cannot return.",
          },
          {
            q: "Do SaddleBrooke lakes and golf courses make mesh less effective?",
            a: "No. They explain why birds stay nearby, but mesh does not depend on moving the flock out of the community. It closes the sheltered space under your panels after cleanup, so nearby water and food no longer come with a nesting site on your roof.",
          },
          {
            q: "Will the mesh be visible from the street in SaddleBrooke?",
            a: "It is hard to spot on most single level homes because it sits under the panel edge in shadow. The crew clips it to the panel frame or rails rather than drilling into the roof. SaddleBrooke and SaddleBrooke Ranch have separate architectural review, so the right association still needs to be checked.",
          },
          {
            q: "Does bird mesh need a Pinal County permit in SaddleBrooke?",
            a: "A standard mesh install on an existing array usually does not, because it clips to the panel frame and rails instead of changing the roof structure. SaddleBrooke is unincorporated and Pinal County handles permits, while architectural review is a separate community process.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "SaddleBrooke's foothill setting near Oracle catches more windblown dust off the Santa Catalinas than a valley-floor subdivision does — and its single-level roofs make quick work of cleaning once we're there.",
        whyItMatters:
          `SaddleBrooke sits at roughly 3,300 feet against the Santa Catalinas in Pinal County, higher and more exposed than the valley floor, and its summer storm season runs June 15 through September 30, with dust ahead of the storms and mineral spotting after. SaddleBrooke is a 55+ age-restricted community in the Santa Catalina Mountain foothills near Oracle, developed by Robson Communities, with SaddleBrooke Ranch as a newer, separate age-restricted Robson community nearby — both sit high enough against the mountains to catch extra windblown dust beyond the valley-floor norm. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs in output</a>.`,
        permitNote:
          `SaddleBrooke is unincorporated, so permits and inspections go through Pinal County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "Elevation changes the dirt in SaddleBrooke. At roughly 3,300 feet, overnight dew is more common here than on the valley floor, and dew is what turns dust into a coating: fine dust settles on the glass during the day, dew wets it overnight, and by morning it has cemented into a film that dry brushing and wind do not clear. The cycle repeats nightly through the dusty parts of the year, so the build-up is less a layer of loose dirt than a bonded haze. That is exactly the kind of film a deionized water wash is made for, since it has to be floated off, not swept.",
        faqs: [
          {
            q: "How often should I clean my solar panels in SaddleBrooke?",
            a: `Twice a year for most homes: once before monsoon season and once after. SaddleBrooke's position against the mountains means extra windblown dust, and the monsoon rain leaves mineral spotting as it dries, so cleaning on both sides of the season keeps output steady. <a href="/guides/solar-panel-cleaning-arizona/">See the full cleaning guide</a>.`,
          },
          {
            q: "Are SaddleBrooke's single-level homes quicker to clean than a two-story house?",
            a: `Generally, yes — lower rooflines mean simpler access, which tends to make SaddleBrooke and SaddleBrooke Ranch visits faster than a comparable two-story home elsewhere.`,
          },
        ],
      },
    },
  },

  "picture-rocks": {
    jurisdiction: { type: "unincorporated", authority: "Pima County" },
    communities: [],
    content: {
      "pigeon-proofing-solar-panels": {
        intro:
          "Picture Rocks' wide-open, ranchette-style lots mean fewer neighbors but no fewer pigeons — the birds travel from the surrounding desert just as readily as from a next-door roof.",
        whyItMatters:
          `Picture Rocks sits about 20 miles northwest of downtown Tucson against Saguaro National Park's Tucson Mountain District — an "Old West ranchette" area of generous lot sizes, quiet desert scenery, and Hohokam petroglyphs in the surrounding hills. The wide spacing between homes doesn't reduce pigeon activity the way it might with some pests; these birds range widely and treat an isolated solar array as reliably as a densely packed subdivision one. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why pigeons choose the space under a panel regardless of how remote it is</a>.`,
        permitNote:
          `Picture Rocks is unincorporated, so permits and inspections go through Pima County rather than a local town government.`,
        removalLocal:
          "Picture Rocks properties are spread out, with bigger arrays on ranchette lots and desert birds ranging in from open land in every direction. Removal out here means clearing nests and droppings from the full array, sanitizing the space underneath, and sealing the gap in the same visit, even when the nearest neighbor is a quarter mile away. The distance changes the logistics, not the job: a flock that has settled under an isolated array has no reason to leave on its own, so the clear-out has to be complete.",
        proofingLocal:
          "Picture Rocks arrays can be isolated without being protected. Wide ranchette lots and open desert around the Tucson Mountains give birds room to range, and a raised array still offers shade and cover that the surrounding land does not. Larger properties may also carry bigger systems, which means more perimeter and more places for nesting material to collect. Distance makes a complete first visit worthwhile. The underside is cleared, the wiring area checked, and the full edge sealed in the same trip instead of leaving a short side for the flock to rediscover.",
        faqs: [
          {
            q: "Does being this close to Saguaro National Park affect service in Picture Rocks?",
            a: `Not for permitting — there's no park-adjacency restriction on residential solar work — but properties out here do tend to be larger and further apart, which we factor into scheduling.`,
          },
          {
            q: "Do Picture Rocks' generous lot sizes mean bigger arrays to proof?",
            a: `Often, yes — larger custom homes on ranchette-sized lots frequently carry bigger arrays than a standard suburban roof, which is part of why we quote after an in-person look. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">How array size affects nesting risk</a>.`,
          },
          {
            q: "Will pigeons really travel across open desert to reach an isolated Picture Rocks roof?",
            a: `Yes. Pigeons range widely between water, food, and roost sites, and the wide spacing between Picture Rocks homes does not slow them down. An isolated array against Saguaro National Park's Tucson Mountain District gets found and used the same way a subdivision array does, because the shelter under the panels is the draw, not the density of the neighborhood. <a href="/guides/pigeons-and-solar-panels/why-pigeons-nest-under-solar-panels/">Why the gap under a panel draws birds in any setting</a>.`,
          },
          {
            q: "Are ground-mounted arrays on Picture Rocks ranchette lots at risk too?",
            a: `They can be, but the risk profile is different from a roof mount: a ground array sits closer to the desert floor, so the inspection looks at the mounting height, the clearance underneath, and what is roosting nearby before deciding how the gap gets sealed. Ranchette lots in Picture Rocks carry both styles, which is part of why the quote follows an in-person look rather than a panel count alone. <a href="/guides/pigeons-and-solar-panels/ground-mounted-vs-roof-mounted-pigeon-risk/">Ground-mounted versus roof-mounted pigeon risk, side by side</a>.`,
          },
          {
            q: "Is one visit enough for an isolated Picture Rocks array?",
            a: "For most homes, yes. Nest removal, sanitizing, and the full mesh perimeter are planned as one visit. That matters out here because leaving an edge open or returning later for cleanup gives a desert flock time to settle back under the panels.",
          },
        ],
      },
      "solar-panel-cleaning": {
        intro:
          "Picture Rocks' unpaved roads and open desert surroundings mean more dust reaching your panels between visits than a paved subdivision closer to the city.",
        whyItMatters:
          `Picture Rocks is ranchette country, wide lots and unpaved roads against the Tucson Mountains, and the summer pattern here runs from mid-June through September: dust builds ahead of the monsoon storms and the rain leaves mineral spotting behind. Picture Rocks sits about 20 miles northwest of downtown Tucson against Saguaro National Park's Tucson Mountain District, an "Old West ranchette" area of generous lot sizes and quiet desert scenery — and many of its access roads are unpaved, which adds dust beyond the seasonal norm. <a href="/guides/solar-panel-cleaning-arizona/dust-pollen-solar-output-loss-arizona/">What that build-up actually costs in output</a>.`,
        permitNote:
          `Picture Rocks is unincorporated, so permits and inspections go through Pima County rather than a local town government — a routine cleaning visit doesn't typically require one either way.`,
        whyDirty:
          "Out in Picture Rocks, the road in front of your house is a dust source all by itself. Many access roads here are unpaved, and every passing vehicle lifts a plume of fine dirt that drifts and settles on the nearest rooftops. Homes fronting a dirt road collect measurably more than homes a street back on pavement, and ranchette lots have no landscaped buffer, no hedges or lawns to catch any of it first. Open desert on the other sides adds windblown dust on top of the road dust, so panels here film over from several directions at once.",
        faqs: [
          {
            q: "How often should panels be cleaned in Picture Rocks?",
            a: `Twice a year for most homes; unpaved-road properties may benefit from a third visit between monsoon storms. <a href="/guides/solar-panel-cleaning-arizona/seasonal-homeowner-cleaning-schedule/">The full seasonal schedule</a>.`,
          },
          {
            q: "Does being this close to Saguaro National Park affect a cleaning visit?",
            a: `Not for permitting or access — there's no park-adjacency restriction — but larger, farther-apart properties out here do factor into scheduling.`,
          },
          {
            q: "Does an unpaved road really change a Picture Rocks cleaning schedule?",
            a: "It can. Passing vehicles lift fine dirt that settles on the nearest roofs, and ranchette lots have little landscaping to catch it first. Homes fronting dirt roads often collect more than homes a street back on pavement.",
          },
        ],
      },
    },
  },
};
