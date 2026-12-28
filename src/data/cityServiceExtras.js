// Narrow per city and service additions. Keys are "service-slug/city-slug" so an
// entry here changes exactly one city page and no other. This file exists so a
// single page can get a hand-written title, meta, sections, and extra FAQs
// without editing the large cityContext.js or the shared templates in seo.js.
// Paragraphs are pre-authored HTML, like the FAQ answers in cityContext.js.
// FAQ answers here render visibly and in FAQPage schema from the same array.

export const CITY_SERVICE_EXTRAS = {
  "pigeon-proofing-solar-panels/oro-valley": {
    sections: [
      {
        heading: "Pigeon control for solar homes in Oro Valley",
        paragraphs: [
          "Homeowners searching for pigeon control in Oro Valley usually mean one thing: the birds under the panels have to go, and they have to stay gone. For a solar home, control is exclusion. We clear the nests and droppings from under the array, sanitize the space, and fit stainless mesh around the full perimeter, so pigeons lose the sheltered gap they came for.",
          "That is different from trapping or treating a whole property for birds, and we do not claim those services. If pigeons are roosting on a patio cover away from the array, or on a roof without panels, mesh on the array will not solve that part. What it does solve is the part that damages panels and wiring: nesting, droppings, and repeat roosting in the space under the panels. In Rancho Vistoso and Sun City Oro Valley, where single story rooflines put that gap close to patios and driveways, closing it is usually the whole job.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is pigeon proofing the same as pigeon control in Oro Valley?",
        a: "For a solar home, mostly yes. Pigeon control here means removing the nests and droppings already under the array and sealing the gap with stainless mesh so the birds cannot return. It does not mean trapping or a property wide pest treatment. If the birds are only under your panels, proofing is the control step that lasts.",
      },
    ],
  },
  "solar-panel-cleaning/oro-valley": {
    seo: {
      title: "Solar Panel Cleaning in Oro Valley and Rancho Vistoso",
      meta: "Solar panel cleaning in Oro Valley and Rancho Vistoso with deionized water and soft tools. Local crew, free quote by form in 24 to 48 hours.",
    },
    sections: [
      {
        heading: "Access and layout in Oro Valley and Rancho Vistoso",
        paragraphs: [
          "Rancho Vistoso is part of the Oro Valley cleaning area, so a home there uses this page and the same quote form. What the quote needs is mostly about reach. The number of stories matters. Roof pitch matters too, because a steep array is slower to work than a low one.",
          "If you know the roof surface, say so. Tile, shingle, and flat roofs are not walked or worked the same way. Rough answers are fine, and there is no need to measure anything. The wash itself stays the same: deionized water and soft tools, with no chemicals.",
        ],
      },
      {
        heading: "What a cleaning can fix, and what it cannot",
        paragraphs: [
          "A cleaning deals with what is sitting on the glass. That means surface dust and pollen film. It also takes off the mineral spotting monsoon rain can leave behind when it dries.",
          "It will not fix shade from a tree. An inverter fault or a wiring problem needs a solar repair visit, not a wash. Nests under the array are separate work as well. If droppings keep showing up under the panel edge, read about <a href=\"/pigeon-proofing-solar-panels/oro-valley/\">solar panel pigeon proofing in Oro Valley</a> and mention the birds in your quote request, so the reply covers the right job.",
        ],
      },
      {
        heading: "What to send for an Oro Valley quote",
        paragraphs: [
          "The form takes a few minutes. These details make the reply a real number instead of a round of follow up questions:",
        ],
        list: [
          "The service address",
          "Panel count, if you know it",
          "Number of stories",
          "Roof type, if you know it",
          "When the panels were last cleaned, if ever",
          "Birds or droppings you can see from the ground",
          "Gate or access notes",
        ],
        closing:
          "Skip anything you do not know. There is no need to get on the roof for photos or counts. The quote is free, by form, with a reply in 24 to 48 hours.",
      },
    ],
    faqs: [
      {
        q: "Is Rancho Vistoso included in Oro Valley solar panel cleaning?",
        a: "Yes. Rancho Vistoso is one of the communities served on this page, along with Sun City Oro Valley. Use the quote form and give the service address. The reply comes back in 24 to 48 hours.",
      },
      {
        q: "Will rain clean my solar panels?",
        a: "Not reliably. Rain can rinse loose dust, but it may leave mineral spotting when it dries, and it may not remove film stuck to the glass. If the panels still look hazy after rain, that film is what a deionized wash is for.",
      },
    ],
  },
  "solar-panel-cleaning/catalina-foothills": {
    seo: {
      title: "Solar Panel Cleaning in Catalina Foothills | Free Quote",
      meta: "Solar panel cleaning in Catalina Foothills, La Paloma and Ventana Canyon. Deionized water, soft tools, gate access planned ahead. Free form quote.",
    },
    sections: [
      {
        heading: "Gate access and mountain lots",
        paragraphs: [
          "A Foothills quote starts with access, not just panel count. La Paloma, Ventana Canyon, and Skyline Country Club require gate clearance, so name the community in the form and add any guard or entry instructions you already know.",
          "Slope matters after that. A mountain-facing lot can put the array well above the driveway even when the house itself is one story. Stories, roof pitch, and roof surface, if you know them, help the crew plan the reach before arriving. Nobody needs to climb up to measure.",
        ],
      },
      {
        heading: "Film, shade, or a system problem?",
        paragraphs: [
          "Canyon dust and decomposed granite usually leave an even, gritty haze. That is cleaning work. A sharp drop on one string, an inverter alert, or shade that moves across the array points somewhere else, and a wash should not be sold as the fix.",
          "Droppings concentrated below one panel edge are another clue. Mention them in the form. Cleaning removes what is on the glass, while <a href=\"/pigeon-proofing-solar-panels/catalina-foothills/\">pigeon proofing in Catalina Foothills</a> deals with birds using the space underneath.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I include for a Catalina Foothills cleaning quote?",
        a: "The service address and community, gate instructions, panel count if known, stories, roof type if known, and when the panels were last cleaned. Add any droppings or inverter alerts you have noticed. The quote is free by form, with a reply in 24 to 48 hours.",
      },
    ],
  },
  "solar-panel-cleaning/casas-adobes": {
    seo: {
      title: "Solar Panel Cleaning in Casas Adobes | Free Quote",
      meta: "Solar panel cleaning in Casas Adobes for large arrays and acre lots. Deionized water, soft tools, output checked where possible. Free form quote.",
    },
    sections: [
      {
        heading: "Cleaning a larger Casas Adobes array",
        paragraphs: [
          "This page is for the wash itself. Casas Adobes lots often run over an acre, so the useful quote details are panel count, how many roof planes the array uses, and whether mature trees shade part of it during the day.",
          "Separate roof planes can soil at different rates. One may catch open wind while another sits under desert trees. If your monitoring shows an even slow dip, surface film is a reasonable suspect. If one section fell suddenly, say that too, because cleaning will not repair wiring or an inverter fault.",
        ],
      },
      {
        heading: "Before you request the quote",
        paragraphs: [
          "A ground level look is enough. Note hazy glass, droppings below an edge, and the last cleaning date if you have it. Panel count helps most on a large system, but a rough count from the install paperwork is fine.",
          "If birds are nesting under the panels, the job may need more than a wash. Compare <a href=\"/pigeon-proofing-solar-panels/casas-adobes/\">pigeon proofing in Casas Adobes</a>, then describe both problems in one form request so the reply does not price the wrong visit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does panel count change a Casas Adobes cleaning quote?",
        a: "Yes. Cleaning is quoted per home, and panel count, stories, roof pitch, roof surface, and access all affect the time on site. Send what you know and skip the rest. There is no need to get on the roof to count.",
      },
    ],
  },
  "solar-panel-cleaning/saddlebrooke": {
    seo: {
      title: "Solar Panel Cleaning in SaddleBrooke | Free Quote",
      meta: "Solar panel cleaning in SaddleBrooke and SaddleBrooke Ranch. Deionized water for bonded desert film, soft tools, no chemicals. Free form quote.",
    },
    sections: [
      {
        heading: "SaddleBrooke and SaddleBrooke Ranch",
        paragraphs: [
          "Both communities use this page. Give the exact service address in the form, plus any gate or community access notes, so the visit is planned for the right side of the area.",
          "Many homes here are single level, which can simplify access, but pitch and roof surface still matter. Tile is not worked like shingle, and a low roof with a steep array is not automatically a quick job. Rough details are enough for the first reply.",
        ],
      },
      {
        heading: "Why the haze does not blow off",
        paragraphs: [
          "At roughly 3,300 feet, overnight dew can wet the day's dust and leave it bonded to the glass by morning. Dry brushing may move loose grit while leaving that film behind.",
          "The wash uses deionized water and soft tools, with no chemicals. It is meant for dust, pollen, and mineral spotting on the surface. It will not correct shade, an inverter alert, or birds nesting underneath. If droppings keep returning below the array, mention them and see <a href=\"/pigeon-proofing-solar-panels/saddlebrooke/\">pigeon proofing in SaddleBrooke</a>.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is SaddleBrooke Ranch included in SaddleBrooke cleaning?",
        a: "Yes. SaddleBrooke and SaddleBrooke Ranch are both served from this page. Use the quote form, give the service address and access notes, and expect a reply in 24 to 48 hours.",
      },
    ],
  },
  "solar-panel-cleaning/tanque-verde": {
    seo: {
      title: "Solar Panel Cleaning in Tanque Verde | Free Quote",
      meta: "Solar panel cleaning in Tanque Verde for wash silt, road dust and horse property grit. Deionized water, soft tools, no chemicals. Free form quote.",
    },
    sections: [
      {
        heading: "Road, wash, and horse property dust",
        paragraphs: [
          "Tanque Verde panels can collect three kinds of soil in one season. Fine silt dries after Tanque Verde Wash runs. Unpaved roads add dust between storms. Hay and arena footing can add a grittier layer on horse properties.",
          "That mix is why the last cleaning date helps. So does a plain note about the road surface and whether animals or an arena sit near the house. It tells the crew whether to expect loose dust or a film that has been wetted and dried in place.",
        ],
      },
      {
        heading: "Access on larger Tanque Verde lots",
        paragraphs: [
          "Add gate instructions and anything that affects where a vehicle can park. Panel count, stories, roof pitch, and roof type complete the useful picture. A ground level photo can help if you already have one, but do not climb up to take it.",
          "Cleaning handles the glass. Nests and repeated droppings under the array are separate. If that is what you are seeing, read about <a href=\"/pigeon-proofing-solar-panels/tanque-verde/\">pigeon proofing in Tanque Verde</a> and put both issues in the form.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I mention horses or an unpaved road in my quote request?",
        a: "Yes. Both can change how fast film builds and what the crew should expect on the glass. Add the last cleaning date if you know it. The quote is still per home, based on the array and access.",
      },
    ],
  },
  "solar-panel-cleaning/marana": {
    seo: {
      title: "Solar Panel Cleaning in Marana, AZ | Free Quote",
      meta: "Solar panel cleaning in Marana, Dove Mountain and Gladden Farms. Deionized water for farm and construction dust, soft tools. Free form quote.",
    },
    sections: [
      {
        heading: "Farm dust is not construction dust",
        paragraphs: [
          "Marana panels can get both. Fields along the Santa Cruz put fine dust into the air when they are worked, and dirt irrigation roads keep it moving. New grading near Dove Mountain or Gladden Farms throws a coarser layer that can appear much faster.",
          "Tell us which one fits your street. A home beside active grading may not belong on the same schedule as an established street farther from the work. The baseline remains before and after monsoon, with the actual film deciding whether another visit makes sense.",
        ],
      },
      {
        heading: "What makes the Marana quote accurate",
        paragraphs: [
          "Panel count, stories, roof pitch, and roof surface set the work. Community and gate notes set the access. The last cleaning date and any nearby construction explain the soil.",
          "If output dropped all at once or the inverter is showing an alert, include that instead of assuming dust. A wash removes surface film. It does not repair electrical faults, and it does not stop birds nesting under an array. For that problem, see <a href=\"/pigeon-proofing-solar-panels/marana/\">pigeon proofing in Marana</a>.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are Dove Mountain and Gladden Farms included in Marana cleaning?",
        a: "Yes. Both communities are served from this page. Give the service address, community, access notes, and panel count if known. The free form quote gets a reply in 24 to 48 hours.",
      },
    ],
  },
  "pigeon-proofing-solar-panels/tucson": {
    sections: [
      {
        heading: "Roof types change the mesh fit in Tucson",
        paragraphs: [
          "Tucson arrays sit on curved S-tile, flat concrete tile, foam coated flat roofs, and low pitch patio sections, sometimes two or three of those on one house. The mesh job changes with each one. On S-tile the bottom edge is worked into the tile wave so no crescent opening is left at the low points. On foam, nothing can be fastened into the coating, so the clip to frame method is what protects the waterproofing.",
          "Our guide to <a href=\"/guides/pigeons-and-solar-panels/tucson-roof-types-bird-mesh/\">bird mesh on Tucson roof types</a> walks through each surface, including mixed roofs and parapet sections. If you know your roof type, name it in the quote form. It is one of the details that sets the fitting time before the crew arrives.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Tucson roof type change how bird mesh is fitted?",
        a: "Yes. The mesh and clips are the same, but the fit follows the roof. S-tile needs the mesh worked into its curved profile, flat foam roofs need a taller seal with no fasteners in the coating, and low pitch sections are sealed as their own sections. Mixed roofs get each section fitted on its own profile.",
      },
    ],
  },
};
