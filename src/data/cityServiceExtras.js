// Narrow per city and service additions. Keys are "service-slug/city-slug" so an
// entry here changes exactly one city page and no other. This file exists so a
// single page can get a hand-written title, meta, sections, and extra FAQs
// without editing the large cityContext.js or the shared templates in seo.js.
// Paragraphs are pre-authored HTML, like the FAQ answers in cityContext.js.
// FAQ answers here render visibly and in FAQPage schema from the same array.

export const CITY_SERVICE_EXTRAS = {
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
};
