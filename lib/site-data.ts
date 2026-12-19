export type EventTypeId = "wedding" | "corporate" | "gala" | "birthday";
export type EventVibeId = "elegant" | "modern" | "garden" | "grand";

export interface NavLink {
  label: string;
  href: string;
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
  location: string;
  guests: string;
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

export interface Testimonial {
  quote: string;
  author: string;
  eventType: string;
  image: string;
  alt: string;
}

export const SITE = {
  name: "Harbourline",
  tagline:
    "Candles, long tables, and quiet logistics for nights meant to be lingered over.",
  addressLines: ["240 Mercer Wharf, Suite 4B", "Halifax, NS B3J 2Z1"],
  email: "hello@harbourline.example",
  phone: "+1 (902) 555-0148",
  instagramHandle: "@harbourline.events",
  copyright: "© 2026 Harbourline Events. All rights reserved.",
  conceptNote:
    "Concept rebuild by OrbitFlow for demo purposes. Not affiliated with any brand.",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Plan", href: "/#planner" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/contact" },
];

export const HERO = {
  headlineWords: ["We", "plan", "the", "nights", "you’ll", "keep"],
  headlineEmphasis: ["telling", "stories", "about."],
  subtitle:
    "I’m Claire. For fifteen years my team and I have looked after candlelit weddings, harbour galas and long dinners, so the people hosting them get to actually be in the room.",
  signature: "Claire Whitfield, founder",
  primaryCta: { label: "Sketch your night", href: "/#planner" },
  secondaryCta: { label: "See a few evenings", href: "/#work" },
  image: {
    src: "/images/hero-dinner-poster.webp",
    alt: "Two guests at a candlelit outdoor dinner leaning in to clink glasses, flowers and pillar candles on the table",
    width: 1280,
    height: 720,
  },
  video: {
    webm: "/video/hero-dinner.webm",
    mp4: "/video/hero-dinner.mp4",
  },
} as const;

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
  eyebrow: "A night we’ll never forget",
  title: "When an October squall moved dinner inside the glasshouse",
  sentences: [
    "By four o’clock the wind shifted off the harbour, and forty-five minutes before guests arrived our team carried three hundred beeswax tapers and a hundred metres of linen indoors.",
    "Rain tapped softly against the arched glass while Hannah and Leo poured champagne between long tables crowded with autumn pears, olive branches, and wild garden roses.",
    "At midnight someone cleared the centre aisle, a violin took over from the band, and nobody noticed the storm had passed hours ago.",
  ],
  quote:
    "“We didn’t worry once. We walked in, heard the rain on the glass, saw every candle lit, and felt held by everyone we love.”",
  attribution: "Hannah & Leo — Autumn Glasshouse Wedding",
  image: {
    src: "/images/story-mother-bride.webp",
    alt: "Hannah in her lace wedding dress hugging her mum, both smiling with their eyes half closed",
    width: 512,
    height: 640,
  },
  caption: "Hannah and her mum, ten minutes before the rain moved everyone inside.",
  captionDate: "18 October 2025",
} as const;

export const PORTFOLIO: readonly PortfolioItem[] = [
  {
    id: "mercer-courtyard",
    title: "The Mercer Courtyard Wedding",
    detail: "160 guests under bistro lights · 3-day celebration",
    category: "Wedding",
    location: "Halifax, NS",
    guests: "160 guests",
    image: "/images/work-wedding.webp",
    alt: "A groom holding up the long lace train of his bride’s gown as they walk across the courtyard lawn",
    width: 960,
    height: 640,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "linen-place-setting",
    title: "Autumn Supper at Point Pleasant",
    detail: "Intimate harvest tasting · hand-calligraphed menus",
    category: "Private Dinner",
    location: "Halifax, NS",
    guests: "64 guests",
    image: "/images/table-linen.webp",
    alt: "Close-up of a warm candlelit wedding place setting with white flowers and cream menu card",
    width: 900,
    height: 1350,
    aspectClass: "aspect-[2/3]",
  },
  {
    id: "maritime-gala",
    title: "Harbour Children’s Benefit Gala",
    detail: "420 seated donors · live jazz and twilight reveal",
    category: "Gala",
    location: "Pier 21 Hall",
    guests: "420 guests",
    image: "/images/work-gala.webp",
    alt: "A plated first course being set down on a crowded, candlelit gala table with bread and wine glasses",
    width: 960,
    height: 640,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "golden-hour-toast",
    title: "Clara’s Fortieth on the Terrace",
    detail: "Late-afternoon champagne toast turning midnight dance",
    category: "Birthday",
    location: "Chester Basin",
    guests: "85 guests",
    image: "/images/champagne-toast.webp",
    alt: "Friends raising champagne flutes in golden afternoon sunlight around a terrace table",
    width: 900,
    height: 600,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "alder-retreat",
    title: "Alder Group partners’ dinner",
    detail: "Forty partners, one long table, no stage and no slides",
    category: "Corporate",
    location: "Hydrostone Market",
    guests: "40 guests",
    image: "/images/work-dinner.webp",
    alt: "A long table set with white tulips in glass jars, stacked wine glasses and a checked cloth in a timber room",
    width: 960,
    height: 640,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "candlelit-table",
    title: "Winter Conservatory Supper",
    detail: "Sage linen, taper glow, and acoustic quartet",
    category: "Wedding",
    location: "Lunenburg, NS",
    guests: "110 guests",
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

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "Claire moved three hundred candles indoors in forty minutes when the harbour wind picked up. Our guests still swear the glasshouse was always Plan A.",
    author: "Hannah & Leo Reid",
    eventType: "Autumn Glasshouse Wedding · 140 guests",
    image: "/images/couple-hands.webp",
    alt: "Hannah and Leo holding hands as they walk down the aisle",
  },
  {
    quote:
      "Claire noticed our youngest speaker was terrified, so she quietly moved him to go first, before the room got loud. He was wonderful. You can’t write that kind of thing into a contract.",
    author: "Evelyn Brooks",
    eventType: "Harbour Children’s Benefit Gala · 420 guests",
    image: "/images/work-gala.webp",
    alt: "Candlelit waterfront gala dinner hall",
  },
  {
    quote:
      "The cake arrived with the wrong name piped on it. Marcus had a pastry chef from Chester fix it in the car park before anyone noticed. We only found out the next morning.",
    author: "Clara & Sam Patel",
    eventType: "Private Milestone Dinner · 85 guests",
    image: "/images/friends-dinner.webp",
    alt: "Friends laughing around a candlelit birthday dinner table",
  },
];

export const INSTAGRAM_STRIP = [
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
