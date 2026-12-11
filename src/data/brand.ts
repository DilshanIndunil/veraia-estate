export const BRAND = {
  name: "Veraia",
  prefix: "Ver",
  italicSuffix: "aia",
  tagline: "Quiet Luxury Hilltop Estate in Kandy Highlands",
  est: "Est. 2016 — Kandy Highlands",
  region: "Kandy Highlands, Sri Lanka",
  since: "Since 2016",
  address: "Hanthana Ridge Road, Kandy 20000, Sri Lanka",
  coordsLat: "7.2906° N",
  coordsLng: "80.6337° E",
  distanceNote: "30 minutes from Kandy",
  email: "hello@veraiaestate.lk",
  reservationsEmail: "reservations@veraiaestate.lk",
  phone: "+94 81 223 9410",
  phoneHref: "tel:+94812239410",
  whatsappNumber: "94812239410",
  mapsUrl: "https://maps.google.com/?q=Hanthana+Mountain+Range+Kandy+Sri+Lanka",
  checkIn: "2:00 PM",
  checkOut: "11:00 AM",
  sealText: "VERAIA ESTATE · KANDY HIGHLANDS · EST. 2016 · ",
  sealGlyph: "V",
} as const;

export function buildVeraiaWhatsApp(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Suites", href: "/suites" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Wellness", href: "/wellness" },
  { label: "Experiences", href: "/experiences" },
  { label: "Journal", href: "/journal" },
] as const;

export const HERO_FEATURED_SUITE = {
  name: "The Tea Ridge Suite",
  specs: [
    { label: "Area", value: "62 m²" },
    { label: "View", value: "Knuckles Mist" },
    { label: "Bed", value: "King size" },
    { label: "Terrace", value: "Private" },
  ],
  image: "/images/suite-tea-ridge.jpg",
  href: "/suites",
} as const;

export const ABOUT_VIGNETTES = [
  "Quiet mornings",
  "Golden afternoons",
  "Long dinners",
  "Open windows",
] as const;

export const EXPERIENCE_CHAPTERS = [
  {
    num: "01",
    kickerTop: "Long",
    kickerBottom: "Mornings",
    titlePlain: "The",
    titleItalic: "Suites",
    description:
      "Spacious retreats designed for long mornings, peaceful evenings, and stays that unfold without hurry.",
    cta: "Explore Suites",
    href: "/suites",
    image: "/images/suite-tea-ridge.jpg",
  },
  {
    num: "02",
    kickerTop: "Restful",
    kickerBottom: "Nights",
    titlePlain: "The",
    titleItalic: "Rooms",
    description:
      "Warm, refined rooms created for restful nights, highland air, and effortless everyday comfort.",
    cta: "Explore Rooms",
    href: "/rooms",
    image: "/images/room-garden.jpg",
  },
  {
    num: "03",
    kickerTop: "Seasonal",
    kickerBottom: "Tables",
    titlePlain: "Seasonal",
    titleItalic: "Dining",
    description:
      "Seasonal highland harvests, intimate open-air tables, and relaxed dining shaped around the rhythm of the day.",
    cta: "Explore Dining",
    href: "/dining",
    image: "/images/dining-pavilion.jpg",
  },
  {
    num: "04",
    kickerTop: "Quiet",
    kickerBottom: "Rituals",
    titlePlain: "Restorative",
    titleItalic: "Wellness",
    description:
      "Restorative stone rituals, warm botanical steam, and still garden pools created to bring body and mind back into balance.",
    cta: "Explore Wellness",
    href: "/wellness",
    image: "/images/wellness-pool.jpg",
  },
  {
    num: "05",
    kickerTop: "Local",
    kickerBottom: "Character",
    titlePlain: "Curated",
    titleItalic: "Experiences",
    description:
      "Thoughtfully curated moments connecting you with Hanthana’s tea ridges, heritage craft, and living highland landscape.",
    cta: "Explore Experiences",
    href: "/experiences",
    image: "/images/exp-tea-walk.jpg",
  },
  {
    num: "06",
    kickerTop: "Shared",
    kickerBottom: "Moments",
    titlePlain: "Private",
    titleItalic: "Gatherings",
    description:
      "Luminous limestone courtyards and long candlelit tables for intimate celebrations and unhurried private occasions.",
    cta: "Explore Gatherings",
    href: "/gatherings",
    image: "/images/gatherings-main.jpg",
  },
] as const;

export const MOMENTS_KEPT = [
  {
    title: "Quiet mornings.",
    caption: "Single-estate Ceylon tea on the terrace while the valley mist lifts.",
    image: "/images/journal-morning.jpg",
  },
  {
    title: "Golden afternoons.",
    caption: "Shade beneath jakwood eaves, a novel, and nowhere else to be.",
    image: "/images/courtyard-about.jpg",
  },
  {
    title: "Long dinners.",
    caption: "Stoneware tables that stay set until the beeswax candles burn low.",
    image: "/images/dining-table.jpg",
  },
  {
    title: "Open windows.",
    caption: "Cool mountain evenings ending with cicadas across the tea ridge.",
    image: "/images/room-light.jpg",
  },
] as const;

export const GUEST_REVIEWS = [
  {
    num: "01",
    headlineLead: "“A stay that made us forget to",
    headlineItalic: "check the time.”",
    body: "Everything felt quietly considered. The limestone architecture, the highland harvests, the stillness of the morning pool — nothing was hurried, and every hour felt effortless.",
    author: "Amelia H.",
    city: "London",
    avatar: "/images/journal-morning.jpg",
    image: "/images/suite-terrace.jpg",
    imageCaption: "The Tea Ridge",
  },
  {
    num: "02",
    headlineLead: "“Where mountain light feels like",
    headlineItalic: "part of the design.”",
    body: "Waking above the Hanthana mist with hot estate tea on our private veranda was unforgettable. Veraia holds a rare restraint that lets the Sri Lankan hills speak for themselves.",
    author: "Henrik V.",
    city: "Copenhagen",
    avatar: "/images/courtyard-about.jpg",
    image: "/images/wellness-pool.jpg",
    imageCaption: "The Garden Pool",
  },
  {
    num: "03",
    headlineLead: "“A dining table we still talk about",
    headlineItalic: "months later.”",
    body: "Three slow evenings beneath the stone colonnade, warm sourdough, heirloom upland vegetables, and the gentlest hospitality. We arrived exhausted and left completely renewed.",
    author: "Claire & Julian M.",
    city: "Zurich",
    avatar: "/images/exp-picnic.jpg",
    image: "/images/dining-pavilion.jpg",
    imageCaption: "The Evening Pavilion",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "How far is Veraia from Colombo Airport and Kandy?",
    answer:
      "Veraia sits on quiet Hanthana Ridge, 30 minutes above Kandy and approximately 3 hours from Bandaranaike International Airport (CMB). Private chauffeured transfers and scenic domestic seaplane landings to Victoria Reservoir can be arranged directly through our estate host.",
  },
  {
    question: "What is included with every suite and room stay?",
    answer:
      "Every stay includes daily seasonal estate breakfast served on your terrace or in the Morning Conservatory, afternoon single-estate Ceylon tea service, full access to the infinity garden pool and movement studio, and dedicated concierge hosting.",
  },
  {
    question: "When is the best season to visit the Kandy Highlands?",
    answer:
      "Our ridge enjoys temperate, breathable highland air year-round (18°C–26°C). December through April offers crisp dry golden mornings, while May through November brings luminous green tea hills, passing valley mist, and dramatic afternoon light.",
  },
  {
    question: "Can dining be tailored for plant-based or dietary preferences?",
    answer:
      "Yes. Because our kitchen harvests daily from our upland garden and nearby Kandyan smallholders, every breakfast, long lunch, and candlelit dinner adapts gracefully for vegetarian, plant-based, gluten-free, or halal preferences.",
  },
  {
    question: "Are private estate buyouts or intimate gatherings available?",
    answer:
      "Yes. Veraia hosts exclusive-use estate buyouts for intimate weddings, milestone family celebrations, and unhurried leadership retreats of up to 24 resident guests.",
  },
] as const;

export const ABOUT_TIMELINE = [
  {
    year: "2016",
    title: "The Beginning",
    text: "Founded on six terraced acres of abandoned heritage tea land along Hanthana Ridge, chosen for its quiet silence and unbroken eastern valley views.",
  },
  {
    year: "2018",
    title: "The First Stay",
    text: "Our original limestone courtyard pavilion and first five rooms opened to travellers seeking calm upland architecture over gilded resort spectacle.",
  },
  {
    year: "2020",
    title: "A New Chapter",
    text: "The highland kitchen garden and organic spice terraces matured, shaping our daily harvest-led dining philosophy across every season.",
  },
  {
    year: "2023",
    title: "The Estate Grows",
    text: "Six cantilevered Ridge Suites, the travertine thermal bath, and the mirror-edged infinity garden pool were carefully nestled into the hillside.",
  },
  {
    year: "2026",
    title: "Still Veraia",
    text: "Ten years on, the principle remains unchanged: honest Sri Lankan stone and timber, open skies, unhurried tables, and space to breathe.",
  },
] as const;

export const ARCHITECTURAL_PILLARS = [
  {
    title: "Natural textures.",
    text: "Hand-trowelled lime plaster, honed pale travertine, and reclaimed Sri Lankan jakwood that weather gracefully with mountain mist and sun.",
    image: "/images/courtyard-about.jpg",
  },
  {
    title: "Soft light.",
    text: "Deep shaded colonnades and floor-to-ceiling frameless openings designed to track the shifting golden hours across the Knuckles horizon.",
    image: "/images/room-light.jpg",
  },
  {
    title: "Honest materials.",
    text: "Unbleached handloom cottons, matte local stoneware, and brushed brass crafted alongside third-generation Kandyan artisans.",
    image: "/images/journal-kitchen.jpg",
  },
] as const;

export const DINING_SPACES = [
  {
    num: "01",
    title: "The Garden Pavilion",
    subtitle: "Open-air lunch & estate tea",
    hours: "12:00 PM – 4:30 PM",
    description:
      "Set beneath slender shade trees overlooking the terraced valley, serving wood-fired flatbreads, crisp heirloom garden leaves, and slow afternoon lunches.",
    image: "/images/dining-table.jpg",
  },
  {
    num: "02",
    title: "The Veraia Table",
    subtitle: "Candlelit seasonal dinner",
    hours: "7:00 PM – 10:30 PM",
    description:
      "Our signature limestone dining room offering a nightly changing four-course menu celebrating upland harvests, roasted spices, and southern coastal catch.",
    image: "/images/dining-pavilion.jpg",
  },
  {
    num: "03",
    title: "The Sunset Veranda",
    subtitle: "Golden hour botanicals & light plates",
    hours: "5:00 PM – 8:00 PM",
    description:
      "A west-facing travertine ledge for unhurried twilight conversations with small-batch botanical infusions, estate wines, and warm spiced olives.",
    image: "/images/hero-estate.jpg",
  },
  {
    num: "04",
    title: "The Morning Conservatory",
    subtitle: "Unhurried highland breakfast",
    hours: "7:00 AM – 11:00 AM",
    description:
      "Bathed in first morning light — warm hoppers, orchard fruit, poached estate eggs, wild kithul honey, and freshly plucked single-estate Ceylon tea.",
    image: "/images/journal-morning.jpg",
  },
] as const;

export const WELLNESS_SPACES = [
  {
    title: "Veraia Massage",
    duration: "60 / 90 min",
    description:
      "Slow, restorative full-body bodywork using warm cold-pressed sesame, cardamom, and highland lemongrass oils in our quiet stone sanctuary.",
    image: "/images/wellness-spa.jpg",
  },
  {
    title: "Thermal Ritual",
    duration: "75 min",
    description:
      "Private travertine steam followed by a sunken warm stone herbal bath infused with crushed cinnamon leaf and fresh mountain spring water.",
    image: "/images/courtyard-about.jpg",
  },
  {
    title: "Movement Studio",
    duration: "Open daily",
    description:
      "An airy timber-framed studio perched among treetops for unguided morning stretch, breathwork, or private restorative yoga.",
    image: "/images/room-light.jpg",
  },
  {
    title: "Garden Pool",
    duration: "Sunrise to dusk",
    description:
      "A 22-metre heated pale-stone infinity pool mirroring open highland skies and framed by silent linen loungers.",
    image: "/images/wellness-pool.jpg",
  },
] as const;

export const WELLNESS_RITUALS = [
  {
    num: "01",
    title: "Morning Stillness",
    time: "6:30 AM",
    text: "Silent sunrise tea and gentle breathwork on the eastern ridge terrace as the valley mist rises.",
  },
  {
    num: "02",
    title: "Garden Meditation",
    time: "10:00 AM",
    text: "Unhurried mindful walking through our terraced spice gardens and quiet frangipani groves.",
  },
  {
    num: "03",
    title: "Herbal Tea Ritual",
    time: "4:00 PM",
    text: "Single-origin white tea and fresh highland botanical infusions poured slowly in the courtyard.",
  },
  {
    num: "04",
    title: "Evening Wind Down",
    time: "8:30 PM",
    text: "Warm cedarwood lantern turndown and calming chamomile-cardamom infusion delivered to your suite.",
  },
] as const;

export const WELLNESS_FAQS = [
  {
    question: "Should spa treatments be booked before arrival?",
    answer:
      "We keep our stone treatment suites deliberately intimate, so reserving preferred morning or late-afternoon times 48 hours prior to arrival ensures effortless availability.",
  },
  {
    question: "Is the infinity garden pool heated?",
    answer:
      "Yes. Because Kandy Highlands evenings turn wonderfully cool, our travertine garden pool is gently warmed year-round for sunrise and twilight swims.",
  },
  {
    question: "Are private yoga or breathwork sessions available?",
    answer:
      "Private one-on-one or couple sessions in our Movement Studio or on your suite terrace can be arranged daily with our resident holistic practitioner.",
  },
] as const;

export const REGIONAL_EXPERIENCES = [
  {
    title: "Tea Ridge Walk",
    duration: "2 hours",
    description:
      "Wander quiet estate footpaths along misty Hanthana contours with our naturalist, pausing at panoramic ridge clearings.",
    image: "/images/exp-tea-walk.jpg",
  },
  {
    title: "Private Estate Tea Tasting",
    duration: "90 min",
    description:
      "Visit a heritage 19th-century hill-country factory and sample rare silver-tip, oolong, and high-grown pekoe harvests.",
    image: "/images/journal-morning.jpg",
  },
  {
    title: "Kandy Market Morning",
    duration: "Half day",
    description:
      "Walk early alongside our head chef through Kandy’s vibrant central market discovering upland heirloom greens, spices, and tropical fruits.",
    image: "/images/journal-kitchen.jpg",
  },
  {
    title: "Highland Ridge Ride",
    duration: "3 hours",
    description:
      "Explore winding tea-country backroads and secluded forest viewpoints by vintage open-top Land Rover or e-bike.",
    image: "/images/location-aerial.jpg",
  },
  {
    title: "Golden Hour Picnic",
    duration: "Late afternoon",
    description:
      "A private linen spread set on our highest meadow lookout with warm sourdough, upland cheeses, figs, and chilled botanicals.",
    image: "/images/exp-picnic.jpg",
  },
  {
    title: "Victoria Reservoir Boat Journey",
    duration: "Half day",
    description:
      "Glide across tranquil highland waters framed by the Knuckles Mountain Range on a quiet private morning excursion.",
    image: "/images/wellness-pool.jpg",
  },
] as const;

export const SIGNATURE_EXPERIENCES = [
  {
    num: "01",
    title: "Slow Morning",
    text: "Sunrise swim, private terrace breakfast, and an unhurried guided walk through the morning mist — designed for guests who measure travel in breath, not checklists.",
  },
  {
    num: "02",
    title: "Local Discovery",
    text: "Private visits to Peradeniya Royal Botanical Gardens, Kandyan brass and handloom studios, and quiet hilltop temples away from the crowds.",
  },
  {
    num: "03",
    title: "A Day Without Plans",
    text: "Our favourite itinerary of all: an open window, a linen lounger by the travertine pool, a long courtyard lunch, and nowhere you need to be.",
  },
] as const;

export const GATHERING_OCCASIONS = [
  {
    num: "01",
    title: "Weddings",
    capacity: "Up to 40 guests",
    description:
      "Exchange vows overlooking misty Hanthana valleys, followed by an unhurried candlelit limestone courtyard feast under open highland stars.",
    image: "/images/gatherings-main.jpg",
  },
  {
    num: "02",
    title: "Private Celebrations",
    capacity: "10 – 30 guests",
    description:
      "Milestone birthdays, anniversaries, and multi-generational family reunions hosted with bespoke seasonal menus and exclusive courtyard privacy.",
    image: "/images/dining-pavilion.jpg",
  },
  {
    num: "03",
    title: "Private Dining",
    capacity: "2 – 18 guests",
    description:
      "Reserve our garden pavilion or sunset veranda for an intimate multi-course harvest dinner prepared around a single long linen table.",
    image: "/images/dining-table.jpg",
  },
  {
    num: "04",
    title: "Business Retreats",
    capacity: "Up to 20 guests",
    description:
      "Step away from city noise into clear mountain air for founders’ offsites, creative residencies, and calm strategic conversations.",
    image: "/images/suite-residence.jpg",
  },
] as const;

export const GALLERY_ITEMS = [
  { category: "Architecture", title: "The Limestone Pavilion", image: "/images/hero-estate.jpg", aspect: "tall" },
  { category: "Suites", title: "Tea Ridge Horizon", image: "/images/suite-tea-ridge.jpg", aspect: "wide" },
  { category: "Dining", title: "Long Courtyard Lunch", image: "/images/dining-table.jpg", aspect: "square" },
  { category: "Wellness", title: "Infinity Garden Pool", image: "/images/wellness-pool.jpg", aspect: "wide" },
  { category: "Landscape", title: "Morning Tea Ridge Mist", image: "/images/exp-tea-walk.jpg", aspect: "square" },
  { category: "Architecture", title: "Sunlit Courtyard Steps", image: "/images/courtyard-about.jpg", aspect: "tall" },
  { category: "Suites", title: "The Terrace Veranda", image: "/images/suite-terrace.jpg", aspect: "square" },
  { category: "Dining", title: "Candlelit Evening Pavilion", image: "/images/dining-pavilion.jpg", aspect: "wide" },
  { category: "Wellness", title: "Travertine Thermal Bath", image: "/images/wellness-spa.jpg", aspect: "square" },
  { category: "Suites", title: "The Light Room", image: "/images/room-light.jpg", aspect: "square" },
  { category: "Landscape", title: "Golden Hour Meadow Picnic", image: "/images/exp-picnic.jpg", aspect: "wide" },
  { category: "Dining", title: "The Estate Kitchen", image: "/images/journal-kitchen.jpg", aspect: "square" },
] as const;
