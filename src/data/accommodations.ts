export interface AccommodationItem {
  id: string;
  name: string;
  subtitle: string;
  area: string;
  view: string;
  bed: string;
  guests: string;
  rate: string;
  description: string;
  highlights: string[];
  image: string;
}

export const VERAIA_SUITES: AccommodationItem[] = [
  {
    id: "garden-suite",
    name: "The Garden Suite",
    subtitle: "Private frangipani terrace",
    area: "56 m²",
    view: "Spice Garden",
    bed: "King size",
    guests: "2 Guests",
    rate: "$420 / night",
    description:
      "Tucked among wild cardamom and white frangipani trees, opening directly onto a walled limestone garden terrace made for unhurried morning tea.",
    highlights: ["Private walled garden", "Outdoor stone rain shower", "Handloom linen lounge"],
    image: "/images/room-garden.jpg",
  },
  {
    id: "terrace-suite",
    name: "The Terrace Suite",
    subtitle: "Elevated sunlit veranda",
    area: "60 m²",
    view: "Valley Canopy",
    bed: "King size",
    guests: "2 Guests",
    rate: "$480 / night",
    description:
      "Elevated above the courtyard colonnade with a timber-shaded stone terrace, deep linen daybed, and unbroken afternoon light across the canopy.",
    highlights: ["20 m² private stone terrace", "Sunken travertine soaking tub", "Separate dressing room"],
    image: "/images/suite-terrace.jpg",
  },
  {
    id: "courtyard-suite",
    name: "The Courtyard Suite",
    subtitle: "Quiet limestone sanctuary",
    area: "58 m²",
    view: "Inner Courtyard",
    bed: "King size",
    guests: "2 Guests",
    rate: "$450 / night",
    description:
      "Centered beside our quiet reflecting pool with soaring timber ceilings, hand-trowelled lime walls, and serene inward architectural stillness.",
    highlights: ["Direct courtyard access", "Writing desk & curated library", "Deep rain shower"],
    image: "/images/courtyard-about.jpg",
  },
  {
    id: "tea-ridge-suite",
    name: "The Tea Ridge Suite",
    subtitle: "Signature hillside suite",
    area: "62 m²",
    view: "Knuckles Mist",
    bed: "King size",
    guests: "2 Guests",
    rate: "$540 / night",
    description:
      "Our signature retreat overlooking rolling emerald tea terraces and distant highland mist — framed by floor-to-ceiling frameless glass and a cantilevered terrace.",
    highlights: ["Panoramic tea-ridge glass wall", "Private sunrise terrace", "Bespoke estate tea bar"],
    image: "/images/suite-tea-ridge.jpg",
  },
  {
    id: "horizon-suite",
    name: "The Horizon Suite",
    subtitle: "Corner ridge panorama",
    area: "74 m²",
    view: "180° Highlands",
    bed: "King size",
    guests: "2–3 Guests",
    rate: "$620 / night",
    description:
      "Positioned at the western prow of the estate so golden hour floods the travertine floors, paired with a generous salon and private plunge terrace.",
    highlights: ["180° sunset mountain panorama", "Heated private plunge terrace", "Expansive living salon"],
    image: "/images/wellness-pool.jpg",
  },
  {
    id: "veraia-residence",
    name: "The Veraia Residence",
    subtitle: "Two-bedroom hillside pavilion",
    area: "135 m²",
    view: "Private Ridge",
    bed: "2 King Suites",
    guests: "Up to 4 Guests",
    rate: "$980 / night",
    description:
      "A standalone private stone residence featuring two serene master suites, a limestone hearth living salon, dining veranda, and dedicated estate butler.",
    highlights: ["Two standalone king suites", "Private dining veranda & hearth", "Dedicated estate host"],
    image: "/images/suite-residence.jpg",
  },
];

export const VERAIA_ROOMS: AccommodationItem[] = [
  {
    id: "garden-room",
    name: "The Garden Room",
    subtitle: "Quiet ground-level retreat",
    area: "36 m²",
    view: "Estate Garden",
    bed: "King size",
    guests: "2 Guests",
    rate: "$290 / night",
    description:
      "Warm lime plaster, reclaimed jakwood detailing, and tall louvered doors opening to birdsong and soft morning garden shade.",
    highlights: ["Private garden bench", "Organic cotton linens", "Limestone rain shower"],
    image: "/images/room-garden.jpg",
  },
  {
    id: "courtyard-room",
    name: "The Courtyard Room",
    subtitle: "Steps from the colonnade",
    area: "38 m²",
    view: "Courtyard Arches",
    bed: "King or Twin",
    guests: "2 Guests",
    rate: "$310 / night",
    description:
      "Thoughtfully proportioned around quiet courtyard light, offering calm simplicity, tactile stoneware accents, and restful night air.",
    highlights: ["Flexible King or Twin bedding", "Handmade Kandyan ceramics", "Silent ceiling fan & AC"],
    image: "/images/courtyard-about.jpg",
  },
  {
    id: "terrace-room",
    name: "The Terrace Room",
    subtitle: "With open stone balcony",
    area: "42 m²",
    view: "Tea Terraces",
    bed: "King size",
    guests: "2 Guests",
    rate: "$340 / night",
    description:
      "Features a deep private stone balcony with woven lounge chairs looking east toward morning mist drifting across the tea bushes.",
    highlights: ["Private morning-sun balcony", "Estate Ceylon tea tray", "Walk-in stone shower"],
    image: "/images/suite-terrace.jpg",
  },
  {
    id: "light-room",
    name: "The Light Room",
    subtitle: "Sun-washed upper sanctuary",
    area: "44 m²",
    view: "Open Skies",
    bed: "King size",
    guests: "2 Guests",
    rate: "$360 / night",
    description:
      "Named for the pale golden sunbeams that move gently across its pale travertine floor and flowing unbleached linen drapery all afternoon.",
    highlights: ["Dual-aspect natural light", "Minimalist reading nook", "Botanical bath rituals"],
    image: "/images/room-light.jpg",
  },
  {
    id: "horizon-room",
    name: "The Horizon Room",
    subtitle: "Elevated ridge outlook",
    area: "46 m²",
    view: "Hanthana Ridge",
    bed: "King size",
    guests: "2 Guests",
    rate: "$385 / night",
    description:
      "Our highest room along the eastern ridge, pairing serene minimalist interiors with sweeping mountain views right from the headboard.",
    highlights: ["Unbroken ridge view from bed", "Evening turndown lantern ritual", "Deep soaking tub"],
    image: "/images/suite-tea-ridge.jpg",
  },
];

export const STAY_INCLUSIONS = [
  "Seasonal estate breakfast in the Morning Conservatory or on your terrace",
  "Daily afternoon single-origin Ceylon tea & warm baked pastries",
  "Unrestricted access to the heated infinity garden pool & Movement Studio",
  "Handcrafted botanical bath amenities & organic Sri Lankan cotton linens",
  "High-speed discreet Wi-Fi & curated hillside walking maps",
  "Dedicated estate host for transfers, dining, and regional journeys",
] as const;

export const SUITES_FAQS = [
  {
    question: "Can suites accommodate an extra bed or family stay?",
    answer:
      "The Horizon Suite comfortably welcomes a third guest on a custom daybed, while The Veraia Residence hosts up to four guests across two private king bedrooms. Adjoining Terrace Suites can also be paired for families.",
  },
  {
    question: "What are check-in and check-out times?",
    answer:
      "Check-in begins at 2:00 PM and check-out is at 11:00 AM. Early arrivals are warmly welcomed with estate tea by the garden pool while we prepare your suite.",
  },
  {
    question: "Are private airport transfers included or arranged separately?",
    answer:
      "We coordinate private air-conditioned transfers from Colombo (CMB), Kandy railway station, or Victoria Reservoir seaplane pier upon confirmation of your stay.",
  },
] as const;
