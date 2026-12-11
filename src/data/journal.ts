export interface JournalPost {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  subheading: string;
  subheadingMinor?: string;
  lead: string;
  paragraphs: string[];
  closingParagraphs: string[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "the-beauty-of-a-slow-morning",
    category: "Slow Living",
    readTime: "4 min read",
    date: "November 2026",
    title: "The Beauty of a Slow Morning",
    excerpt: "Why the best highland mornings rarely need a plan.",
    image: "/images/journal-morning.jpg",
    subheading: "Nowhere you need to be",
    subheadingMinor: "A small ritual",
    lead: "In the Kandy Highlands, morning does not arrive all at once. It begins with cool mountain air sliding through wooden shutters, the faint chime of birdsong in the jakwood canopy, and soft mist unravelling over the tea terraces below.",
    paragraphs: [
      "Most modern travel asks us to hurry — set an alarm, check off landmarks, move cleanly from one scheduled reservation to the next. At Veraia, we built the architecture around the opposite instinct: leaving the first two hours of the day completely unscripted.",
      "Step onto honed travertine still cool from the night. Wrap a light handloom throw around your shoulders and let the first cup of single-estate silver-tip tea steep slowly while the eastern ridges shift from slate blue to pale gold.",
    ],
    closingParagraphs: [
      "Whether breakfast arrives at seven or closer to eleven in the Morning Conservatory, warm hoppers and wild kithul honey wait without impatience. When nothing rushes the morning, the rest of the day settles into an unexpectedly generous rhythm.",
    ],
  },
  {
    slug: "an-afternoon-beneath-the-tea-trees",
    category: "Landscape",
    readTime: "5 min read",
    date: "October 2026",
    title: "An Afternoon Beneath the Tea Trees",
    excerpt: "Finding the quietest shade along Hanthana Ridge.",
    image: "/images/exp-tea-walk.jpg",
    subheading: "The quietest corner of the estate",
    lead: "Walk ten minutes past the infinity pool along our worn coral-and-granite footpath and the courtyard voices disappear completely, replaced by the hush of wind moving through centuries-old Albizia shade trees.",
    paragraphs: [
      "Every estate has its favourite hour. Here, between two and four in the afternoon, mountain light softens into liquid honey, turning terraced rows of Camellia sinensis luminous green while cool shade pools beneath the old timber benches.",
      "Guests often bring nothing more than a linen hat, a half-read book, and a flask of chilled lemongrass infusion. There is no signage directing you where to pause — simply follow the contour line until the valley opens beneath your feet.",
    ],
    closingParagraphs: [
      "By the time you wander back toward the limestone courtyard, afternoon tea is being poured under the colonnade, and the mountain mist is already preparing its evening return.",
    ],
  },
  {
    slug: "when-golden-hour-lasts-a-little-longer",
    category: "Atmosphere",
    readTime: "3 min read",
    date: "September 2026",
    title: "When Golden Hour Lasts a Little Longer",
    excerpt: "Watching twilight settle softly across the Knuckles horizon.",
    image: "/images/exp-picnic.jpg",
    subheading: "The best seat at Veraia",
    lead: "Just after five o’clock, the west-facing limestone ledge at Veraia changes temperature and colour all at once. Pale plaster absorbs the amber sun while shadows stretch cleanly across the reflection pool.",
    paragraphs: [
      "Up at nine hundred metres, dusk lingers gently rather than dropping abruptly. First the distant ridges turn muted violet, then hammered brass lanterns flicker awake along the courtyard steps, and finally the evening air cools just enough for a linen jacket.",
      "We keep the Sunset Veranda deliberately sparse — low travertine tables, small bowls of roasted cashew and spice olives, botanical infusions chilled with highland lime, and no background music competing with the valley cicadas.",
    ],
    closingParagraphs: [
      "It is an hour meant for quiet conversation, or simply sitting together in companionable silence while the sky deepens toward indigo.",
    ],
  },
  {
    slug: "the-art-of-the-long-lunch",
    category: "Dining",
    readTime: "4 min read",
    date: "August 2026",
    title: "The Art of the Long Lunch",
    excerpt: "Courses that arrive slowly beneath the garden pavilion.",
    image: "/images/journal-lunch.jpg",
    subheading: "Courses that arrive slowly",
    lead: "A good lunch should never feel like an interruption between morning and afternoon. Beneath our timber Garden Pavilion, lunch becomes the unhurried centrepiece of the day.",
    paragraphs: [
      "Tables are set with heavy unbleached Sri Lankan handloom linen and matte stoneware fired by potters outside Kandy. Dishes come out as the kitchen finishes them: warm wood-fired flatbread brushed with curry-leaf oil, charred upland baby aubergines, heirloom greens cut an hour earlier.",
      "No one checks a watch or clears a glass too quickly. Conversations drift from books to mountain trails while dappled tree shadows shift across the limestone pavers.",
    ],
    closingParagraphs: [
      "By half past three, when fresh papaya sorbet and estate espresso reach the table, you realise an entire afternoon has quietly turned into a favourite memory.",
    ],
  },
  {
    slug: "a-weekend-without-an-itinerary",
    category: "Travel",
    readTime: "5 min read",
    date: "July 2026",
    title: "A Weekend Without an Itinerary",
    excerpt: "What happens when you leave the checklist behind and let the place decide.",
    image: "/images/courtyard-about.jpg",
    subheading: "Let the place decide",
    lead: "When travellers write to our estate host before arriving in Kandy, many begin with ambitious lists — four temples, three viewpoints, a spice plantation, and a train ride all squeezed into forty-eight hours.",
    paragraphs: [
      "We are always happy to arrange private journeys into the hills. Yet time and again, after a guest steps through our limestone colonnade and feels the hush of Hanthana air, half of that itinerary quietly falls away.",
      "A sunrise swim stretches into a second pot of tea. A quick rest on the terrace turns into two hours listening to rain pass gently over terracotta eaves. A weekend measured by stillness somehow feels twice as long as one packed with transit.",
    ],
    closingParagraphs: [
      "Travel rarely asks us to see everything; sometimes it asks only that we stay long enough in one honest place to actually feel it.",
    ],
  },
  {
    slug: "inside-the-veraia-kitchen",
    category: "Craft",
    readTime: "4 min read",
    date: "June 2026",
    title: "Inside the Veraia Kitchen",
    excerpt: "Sourced within reach and cooked with quiet seasonal restraint.",
    image: "/images/journal-kitchen.jpg",
    subheading: "Sourced within reach",
    subheadingMinor: "Cooked with restraint",
    lead: "Every morning at six, baskets of dew-wet gotukola, green peppercorns, heirloom tomatoes, and wild ginger cross the threshold of our pale limestone kitchen from our own terraced beds and neighbours along Hanthana Road.",
    paragraphs: [
      "Our menu is never printed months in advance. Instead, our chefs write the evening’s four courses each afternoon based on what tasted brightest that morning — pairing traditional Kandyan clay-pot spice craft with clean contemporary simplicity.",
      "Spices are toasted whole on dry iron pans and ground fresh by hand so cardamom, Ceylon cinnamon, and roasted coriander announce themselves gently rather than overpowering delicate highland vegetables.",
    ],
    closingParagraphs: [
      "Good cooking, like quiet architecture, knows what to leave out. When ingredients travel mere minutes from soil to stoneware, restraint is the greatest luxury on the table.",
    ],
  },
];

export function getJournalBySlug(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((p) => p.slug === slug);
}
