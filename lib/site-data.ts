export type EventTypeId = "wedding" | "corporate" | "gala" | "birthday";
export type EventVibeId = "elegant" | "modern" | "garden" | "grand";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeadlineLine {
  text?: string;
  emphasis?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface PlannerEventOption {
  id: EventTypeId;
  label: string;
  image: string;
  alt: string;
  included: readonly string[];
}

export interface PlannerVibeOption {
  id: EventVibeId;
  label: string;
  adjective: string;
  image: string;
  alt: string;
  signatureDetail: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  detail: string;
  category: string;
  setting: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  humanLine: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const SITE = {
  name: "Harbourline",
  tagline:
    "Candles, long tables, and quiet logistics for nights meant to be lingered over.",
  addressLines: ["240 Mercer Wharf, Suite 4B", "Halifax, NS B3J 2Z1"],
  email: "hello@harbourline.example",
  phone: "+1 (902) 555-0148",
  copyright: "Harbourline Events is an invented brand.",
  conceptNote:
    "Concept site, designed and built by OrbitFlow:",
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Plan", href: "/#planner" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS: readonly NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const CONCEPT = {
  heading: "What’s real here",
  rows: [
    {
      term: "Invented",
      detail:
        "The studio, its people and its events. The photos are stand-ins. There are no client reviews on this site, because there are no clients.",
    },
    {
      term: "Real",
      detail:
        "The design, the code and the event planner above. Pick an event, set a guest count, and your choices follow you to the contact page.",
    },
    {
      term: "Try it",
      detail:
        "Open it on your own phone, on mobile data. Then run it through Google PageSpeed Insights yourself.",
    },
  ],
} as const;

export const HERO = {
  // One entry per line on phones, so the headline can't re-wrap while it loads.
  headlineLines: [
    { text: "We plan the" },
    { text: "nights you’ll" },
    { text: "keep", emphasis: "telling" },
    { emphasis: "stories about." },
  ],
  subtitle:
    "I’m Claire. My team and I look after candlelit weddings, harbour galas and long dinners, so the people hosting them get to actually be in the room.",
  signature: "Claire Whitfield, founder",
  primaryCta: { label: "Sketch your night", href: "/#planner" },
  secondaryCta: { label: "See a few evenings", href: "/#work" },
  image: {
    src: "/images/hero-dinner-poster.webp",
    alt: "A couple laughing at a candlelit outdoor dinner, with white flowers and a pillar candle on the table",
    width: 1280,
    height: 720,
  },
  video: {
    webm: "/video/hero-dinner.webm",
    mp4: "/video/hero-dinner.mp4",
  },
} as const satisfies { headlineLines: readonly HeadlineLine[] } & Record<string, unknown>;

export const PLANNER_EVENTS: readonly PlannerEventOption[] = [
  {
    id: "wedding",
    label: "Wedding",
    image: "/images/work-wedding.webp",
    alt: "A groom holding up the long lace train of his bride’s gown as they walk across the lawn",
    included: [
      "Full weekend pacing, ceremony cues, and rain-plan architecture",
      "Custom tabletop palette, floral direction, and lighting plot",
      "Trusted kitchen, bakery, wine, and live music introductions",
    ],
  },
  {
    id: "corporate",
    label: "Corporate",
    image: "/images/work-dinner.webp",
    alt: "A long table set with white tulips in glass jars and stacked wine glasses in a timber room",
    included: [
      "Venue sourcing, room acoustics, and AV run so quietly nobody notices it",
      "Hosted hospitality moments from arrival coffee to late supper",
      "Tight run-of-show timing that never feels rushed or stiff",
    ],
  },
  {
    id: "gala",
    label: "Gala",
    image: "/images/work-gala.webp",
    alt: "A plated first course being set down on a crowded, candlelit dinner table",
    included: [
      "Stage flow, donor moments, and live-auction pacing",
      "Table architecture designed for warmth at scale",
      "Dedicated producer on every door, cue, and speaker mic",
    ],
  },
  {
    id: "birthday",
    label: "Birthday",
    image: "/images/friends-dinner.webp",
    alt: "Friends laughing around a warm candlelit table pouring wine during an intimate birthday supper",
    included: [
      "Private estate, gallery, or courtyard venue buyout",
      "Seasonal tasting menu with late-night pours and playlist",
      "Hands-off hosting so you stay seated with your favorite people",
    ],
  },
];

export const PLANNER_VIBES: readonly PlannerVibeOption[] = [
  {
    id: "elegant",
    label: "Elegant",
    adjective: "candlelit",
    image: "/images/table-moody.webp",
    alt: "Moody formal dining table with sage linen napkins, brass holders, and taper candles",
    signatureDetail: "Beeswax tapers, draped raw linen, and string trio acoustics",
  },
  {
    id: "modern",
    label: "Modern",
    adjective: "architectural",
    image: "/images/vibe-modern.webp",
    alt: "A crisp white menu card in calligraphy resting on a white tablecloth beside silver cutlery",
    signatureDetail: "Sculptural stoneware, restrained monochrome stems, and crisp uplighting",
  },
  {
    id: "garden",
    label: "Garden",
    adjective: "garden",
    image: "/images/garden-lights.webp",
    alt: "Long wooden outdoor dinner table under glowing string lights beneath evening trees",
    signatureDetail: "Overhead bistro lights, seasonal herbs, and twilight alfresco seating",
  },
  {
    id: "grand",
    label: "Grand",
    adjective: "black-tie",
    image: "/images/vibe-grand.webp",
    alt: "A groom in a black tuxedo holding two glasses of champagne beside his bride on stone steps",
    signatureDetail: "Soaring floral installations, live brass, and dramatic twilight reveals",
  },
];

export const STORY = {
  eyebrow: "And if it rains?",
  title: "Every outdoor dinner gets a second room, drawn just as carefully",
  sentences: [
    "We plan the indoor room the same week as the garden one. Same tables, same candles, same running order, so a change of weather is a change of address and nothing more.",
    "You and Claire agree on a decision time in advance. If the sky looks wrong by then, we move, and you hear about it in one phone call.",
    "By the time guests arrive, the only clue is the sound of rain on the glass.",
  ],
  image: {
    src: "/images/story-mother-bride.webp",
    alt: "A bride in a lace dress hugging an older woman, both smiling with their eyes half closed",
    width: 512,
    height: 640,
  },
  caption: "Nobody here should be checking the forecast.",
} as const;

export const PORTFOLIO: readonly PortfolioItem[] = [
  {
    id: "mercer-courtyard",
    title: "A courtyard wedding",
    detail: "Bistro lights, long tables, three unhurried days",
    category: "Wedding",
    setting: "Courtyard",
    image: "/images/work-wedding.webp",
    alt: "A groom holding up the long lace train of his bride’s gown as they walk across the courtyard lawn",
    width: 960,
    height: 640,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "linen-place-setting",
    title: "An autumn supper",
    detail: "A harvest tasting with hand-lettered menus",
    category: "Private Dinner",
    setting: "Private house",
    image: "/images/table-linen.webp",
    alt: "Close-up of a warm candlelit wedding place setting with white flowers and cream menu card",
    width: 900,
    height: 1350,
    aspectClass: "aspect-[2/3]",
  },
  {
    id: "maritime-gala",
    title: "A benefit gala",
    detail: "Dinner first, speeches short, live jazz after",
    category: "Gala",
    setting: "Waterfront hall",
    image: "/images/work-gala.webp",
    alt: "A plated first course being set down on a crowded, candlelit gala table with bread and wine glasses",
    width: 960,
    height: 640,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "golden-hour-toast",
    title: "A fortieth on the terrace",
    detail: "Champagne at five, dancing by midnight",
    category: "Birthday",
    setting: "Terrace",
    image: "/images/champagne-toast.webp",
    alt: "Friends raising champagne flutes in golden afternoon sunlight around a terrace table",
    width: 900,
    height: 600,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "alder-retreat",
    title: "A partners’ dinner",
    detail: "One long table, no stage and no slides",
    category: "Corporate",
    setting: "Timber room",
    image: "/images/work-dinner.webp",
    alt: "A long table set with white tulips in glass jars, stacked wine glasses and a checked cloth in a timber room",
    width: 960,
    height: 640,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "candlelit-table",
    title: "A winter supper",
    detail: "Sage linen, taper candles and a string quartet",
    category: "Wedding",
    setting: "Conservatory",
    image: "/images/table-moody.webp",
    alt: "Moody formal dining table with sage linen napkins, brass holders, and lit taper candles",
    width: 900,
    height: 1350,
    aspectClass: "aspect-[2/3]",
  },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Dream",
    description:
      "We start with coffee, a walk through the season you love, and the feeling you want guests to carry home.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Swatches, flowers, light, and floor flow come together in one room study you can genuinely picture.",
  },
  {
    number: "03",
    title: "Plan",
    description:
      "Kitchens, music, timing sheets, and Plan B live in one shared calendar—quietly held by your producer.",
  },
  {
    number: "04",
    title: "Celebrate",
    description:
      "We light the candles before doors open and run the night unseen, right down to the last glass poured.",
  },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    title: "Weddings",
    description:
      "Full-weekend celebrations shaped around unhurried pacing, warm hospitality, and zero guesswork.",
  },
  {
    title: "Corporate events",
    description:
      "Leadership retreats, launches, and client dinners that feel genuinely human instead of rehearsed.",
  },
  {
    title: "Galas and fundraisers",
    description:
      "Evening programmes structured to honour the cause, hold the room’s attention, and invite generosity.",
  },
  {
    title: "Décor and lighting",
    description:
      "Architectural candlelight, natural stems, and tactile table dressing tailored to each room’s daylight.",
  },
  {
    title: "Catering partners",
    description:
      "Seasonal regional menus, cellar pairings, and attentive floor pacing curated with trusted kitchens.",
  },
  {
    title: "Full event logistics",
    description:
      "Permits, load-in schedules, staging, acoustics, and live show calling from sunrise setup to close.",
  },
];

export const TEAM: readonly TeamMember[] = [
  {
    name: "Claire Whitfield",
    role: "Founder & Creative Director",
    humanLine: "Can’t walk past a flower market.",
    image: "/images/team-claire.webp",
    alt: "Black-and-white portrait of Claire Whitfield in a bow blouse, smiling",
    width: 640,
    height: 800,
  },
  {
    name: "David Mercer",
    role: "Executive Producer",
    humanLine: "Tests every dinner playlist on a rainy drive.",
    image: "/images/team-david.webp",
    alt: "Black-and-white photo of David Mercer laughing and looking off to one side",
    width: 526,
    height: 657,
  },
  {
    name: "Priya Nair",
    role: "Head of Design & Florals",
    humanLine: "Collects mismatched brass candlesticks everywhere.",
    image: "/images/team-priya.webp",
    alt: "Black-and-white portrait of Priya Nair smiling, seated in a dim room",
    width: 640,
    height: 800,
  },
  {
    name: "Marcus Okafor",
    role: "Director of Production",
    humanLine: "Always packs a spare corkscrew and umbrella.",
    image: "/images/team-marcus.webp",
    alt: "Black-and-white portrait of Marcus Okafor leaning on a table with his arms folded, grinning",
    width: 512,
    height: 640,
  },
];

export const DETAIL_PHOTOS = [
  {
    src: "/images/detail-placecard.webp",
    alt: "A pine-cone place card tagged ‘Bride’ on a white tablecloth",
  },
  {
    src: "/images/champagne-toast.webp",
    alt: "Champagne flutes raised in golden afternoon sunlight",
  },
  {
    src: "/images/bridal-prep.webp",
    alt: "A bridesmaid fixing the bride’s earring as she laughs, getting ready",
  },
  {
    src: "/images/garden-lights.webp",
    alt: "Outdoor long table under warm dusk string lights",
  },
  {
    src: "/images/detail-bulbs.webp",
    alt: "Warm glowing festoon string bulbs against evening sky",
  },
  {
    src: "/images/detail-tapers.webp",
    alt: "Sculptural taper candles in brass holders beside seasonal flowers",
  },
] as const;

export const CTA_DUSK = {
  src: "/images/cta-dusk-real.webp",
  alt: "A newly married couple sitting in the long grass by a lake at dusk, her head on his shoulder",
  width: 960,
  height: 640,
} as const;
