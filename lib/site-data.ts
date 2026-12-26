export const AIRBNB_URL = "https://www.airbnb.co.in/rooms/1590674098743485986";
export const INSTAGRAM_URL = "https://www.instagram.com/manishreeresidency/";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://airbnb-lime-one.vercel.app"
);

export const PROPERTY = {
  name: "Manishree Residency",
  descriptor: "A Premium Luxury Home",
  host: "Anushree",
  location: "Patrakar Puram, Gomti Nagar, Lucknow",
  neighborhood: "Gomti Nagar, Lucknow",
  accommodation: "The private ground-floor portion of a bungalow",
  bedrooms: 2,
  beds: 2,
  bathrooms: 2.5,
  maximumGuests: 8,
  rating: 4.98,
  reviewCount: 98,
  superhost: true,
  guestFavouriteTopPercent: "Top 5% of homes",
  checkInTime: "After 2:00 pm",
  checkOutTime: "Before 10:00 am",
  listingVerifiedAt: "2026-12-25",
  listingVerifiedLabel: "25 December 2026",
  listingSource: AIRBNB_URL,
} as const;

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Builds an official Airbnb room URL pre-populated with validated dates and
 * adult guest count (verified live on 25 Dec 2026: check_in, check_out, adults).
 * Does not guarantee live availability or pricing.
 */
export function buildAirbnbUrl(options?: {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
}): string {
  const url = new URL(AIRBNB_URL);
  const checkIn = options?.checkIn?.trim() ?? "";
  const checkOut = options?.checkOut?.trim() ?? "";
  if (ISO_DATE_RE.test(checkIn) && ISO_DATE_RE.test(checkOut) && checkOut > checkIn) {
    url.searchParams.set("check_in", checkIn);
    url.searchParams.set("check_out", checkOut);
  }
  if (typeof options?.adults === "number" && Number.isFinite(options.adults)) {
    const clamped = Math.min(PROPERTY.maximumGuests, Math.max(1, Math.round(options.adults)));
    url.searchParams.set("adults", String(clamped));
  }
  return url.toString();
}

export const AMENITIES = [
  {
    title: "A private entrance",
    detail: "Independent entry to the guest accommodation.",
  },
  {
    title: "Two bedrooms",
    detail: "The Sun Room and The Sky Room within one complete stay.",
  },
  {
    title: "A generous lounge",
    detail: "A comfortable living room for time together.",
  },
  {
    title: "A working kitchen",
    detail: "A modular kitchen with everyday cooking essentials.",
  },
  {
    title: "Wi-Fi & workspace",
    detail: "Internet and a dedicated place to work.",
  },
  {
    title: "On-premises parking",
    detail: "Parking is listed as available at the property.",
  },
  {
    title: "Courtyard outlook",
    detail: "An outdoor corner adds a little openness to the stay.",
  },
  {
    title: "Step-free access",
    detail: "Listed for the entrance and several guest areas; confirm your needs with the host.",
  },
] as const;

export const SPACES = [
  {
    number: "01",
    id: "sun-room",
    name: "The Sun Room",
    type: "Bedroom",
    description:
      "A restful bedroom within the private residence, thoughtfully named for a softer kind of morning.",
    note: "One of two bedrooms in the whole-home stay.",
    tone: "sun",
  },
  {
    number: "02",
    id: "sky-room",
    name: "The Sky Room",
    type: "Bedroom",
    description:
      "A second calm retreat, made for unhurried evenings and a comfortable night’s rest.",
    note: "Booked as part of the complete residence.",
    tone: "sky",
  },
  {
    number: "03",
    id: "the-lounge",
    name: "The Lounge",
    type: "Living room",
    description:
      "A spacious shared living room with soft seating and room to settle in together.",
    note: "The listing describes additional bedding by arrangement with the host.",
    tone: "lounge",
  },
  {
    number: "04",
    id: "the-kitchen",
    name: "The Kitchen",
    type: "Modular kitchen",
    description:
      "A well-equipped kitchen gives guests the freedom to prepare meals at their own pace.",
    note: "Meals are not included. Please check the current house rules before cooking.",
    tone: "kitchen",
  },
  {
    number: "05",
    id: "the-courtyard",
    name: "The Courtyard",
    type: "Outdoor detail",
    description:
      "A quieter outdoor corner brings a sense of air and greenery to the home.",
    note: "The listing describes a courtyard view and a private backyard utility area.",
    tone: "courtyard",
  },
] as const;

export const FAQS = [
  {
    question: "Where is Manishree Residency?",
    answer:
      "The residence is in Patrakar Puram, Gomti Nagar, Lucknow. The exact address is shared through Airbnb after booking.",
  },
  {
    question: "Is the stay private?",
    answer:
      "The Airbnb listing describes exclusive guest access to the private ground-floor portion of the bungalow, with an independent entrance.",
  },
  {
    question: "How many guests can stay?",
    answer:
      "The official Airbnb listing currently accommodates up to eight guests across two bedrooms, with extra floor mattresses available in the lounge by arrangement (extra-bed charges may apply). Confirm your exact sleeping setup with the host on Airbnb.",
  },
  {
    question: "Can I book The Sun Room or The Sky Room separately?",
    answer:
      "The listing is for the complete private ground-floor accommodation. The bedrooms are spaces within that stay, not separately advertised rooms.",
  },
  {
    question: "Is there a kitchen? Are meals included?",
    answer:
      "A functioning kitchen is listed. Meals are not included. Please check Airbnb’s current house rules for cooking guidance before your visit.",
  },
  {
    question: "Is parking and Wi-Fi available?",
    answer:
      "On-premises parking, Wi-Fi and a dedicated workspace are listed amenities. Confirm any specific requirements directly with the host.",
  },
  {
    question: "How do I check availability and final policies?",
    answer:
      "Use the official Airbnb listing for live dates, pricing, booking and the latest house rules. This website does not show live availability.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Airbnb lists check-in after 2:00 pm and check-out before 10:00 am. Please confirm arrival or departure flexibility directly with the host before you travel.",
  },
] as const;

export const NEARBY = [
  {
    name: "Patrakar Puram market",
    description: "Local shops, cafés and everyday Lucknow life.",
    query: "Patrakar Puram Market, Gomti Nagar, Lucknow",
  },
  {
    name: "Gomti Nagar railway station",
    description: "A local rail connection noted in the listing.",
    query: "Gomti Nagar railway station, Lucknow",
  },
  {
    name: "Parks & cafés",
    description: "Green spaces and neighbourhood cafés around Gomti Nagar.",
    query: "parks and cafes near Gomti Nagar, Lucknow",
  },
] as const;

export const GOOGLE_MAPS_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=Gomti+Nagar%2C+Lucknow";

/**
 * Verified sub-ratings and guest mention tags observed live on the official
 * Airbnb listing on 25 December 2026 (98 reviews · 4.98 / 5 overall).
 */
export const REVIEW_SUB_RATINGS = [
  { label: "Cleanliness", score: 4.9 },
  { label: "Accuracy", score: 5.0 },
  { label: "Check-in", score: 5.0 },
  { label: "Communication", score: 5.0 },
  { label: "Location", score: 5.0 },
  { label: "Value", score: 5.0 },
] as const;

export const GUEST_MENTION_TAGS = [
  { label: "Hospitality", count: 84 },
  { label: "Cleanliness", count: 42 },
  { label: "Comfort", count: 34 },
  { label: "Condition", count: 30 },
  { label: "Location", count: 25 },
  { label: "Indoor spaces", count: 23 },
  { label: "Amenities", count: 22 },
  { label: "Accuracy", count: 18 },
] as const;

export type ApprovedGuestQuote = {
  id: string;
  quote: string;
  guestName: string;
  stayPeriod: string;
  sourceUrl: string;
};

/**
 * Intentionally empty until the owner supplies approved guest quotations
 * with written permission for reuse on the website.
 */
export const APPROVED_GUEST_QUOTES: ApprovedGuestQuote[] = [];

export type SpaceFeatureMeta = {
  id: "sun-room" | "sky-room" | "the-lounge" | "the-kitchen" | "the-courtyard";
  featured?: boolean;
  highlights: readonly string[];
  photoSrc?: string;
  photoAlt?: string;
};

/**
 * Verified space highlights mapped directly to SPACES in this file.
 * Add owner-approved photoSrc/photoAlt when original photographs are supplied.
 */
export const SPACE_DETAILS: Record<SpaceFeatureMeta["id"], SpaceFeatureMeta> = {
  "the-lounge": {
    id: "the-lounge",
    featured: true,
    highlights: ["Soft seating & dining area", "Step-free access", "Extra floor mattresses by arrangement"],
  },
  "sun-room": {
    id: "sun-room",
    featured: true,
    highlights: ["Double bed & cot", "Room-darkening blinds", "Step-free bedroom access"],
  },
  "sky-room": {
    id: "sky-room",
    highlights: ["Double bed & cot", "Clothes storage & safe", "Step-free bedroom access"],
  },
  "the-kitchen": {
    id: "the-kitchen",
    highlights: ["Full modular kitchen", "Fridge, oven & microwave", "Pour-over coffee & cookware"],
  },
  "the-courtyard": {
    id: "the-courtyard",
    highlights: ["Courtyard outlook", "Outdoor seating & patio", "Private backyard utility area"],
  },
};

export type AmenityCategory = {
  id: string;
  label: string;
  summary: string;
  items: readonly string[];
  note?: string;
};

/**
 * 8 verified categories reflecting the 71 amenities listed on the official
 * Airbnb page (checked 25 December 2026). No unverified facilities added.
 */
export const AMENITY_CATEGORIES: readonly AmenityCategory[] = [
  {
    id: "bedroom-sleeping",
    label: "Bedroom & Sleeping",
    summary: "Two private bedrooms plus bedding essentials for calm nights.",
    items: [
      "Double bed & cot in each bedroom",
      "Room-darkening blinds",
      "Fresh bed linen & extra blankets",
      "Clothes storage, hangers & safe",
      "Iron & clothes drying rack",
      "Washing machine & free in-unit dryer",
    ],
  },
  {
    id: "kitchen-dining",
    label: "Kitchen & Dining",
    summary: "A functioning modular kitchen with everyday cooking equipment.",
    items: [
      "Full modular kitchen & dining table",
      "Refrigerator, mini fridge & freezer",
      "Microwave, oven, cooker & toaster",
      "Pour-over coffee maker, kettle & blender",
      "Rice cooker, breadmaker & basics",
      "Crockery, cutlery & wine glasses",
    ],
    note: "Meals are not included. Non-vegetarian cooking is not permitted in the kitchen.",
  },
  {
    id: "living-entertainment",
    label: "Living & Entertainment",
    summary: "Comfortable shared spaces shaped for unhurried time together.",
    items: [
      "Generous lounge with dining space",
      "Television & reading material",
      "Air conditioning & ceiling fans",
      "Heating available",
      "Courtyard outlook & outdoor furniture",
      "Yoga mat listed by host",
    ],
  },
  {
    id: "internet-workspace",
    label: "Internet & Workspace",
    summary: "Practical connectivity for remote work and longer visits.",
    items: [
      "Wi-Fi throughout the stay",
      "Ethernet connection",
      "Dedicated workspace",
      "24/7 power backup",
      "Solar-assisted residence",
      "Long-term stays (28+ days) allowed",
    ],
  },
  {
    id: "parking-access",
    label: "Parking & Access",
    summary: "Independent entry and charging convenience on a quiet ground floor.",
    items: [
      "Private independent entrance",
      "Free on-premises parking (1 vehicle)",
      "Free on-street & off-premises parking",
      "EV charger & e-bike charger",
      "Gated community setting",
      "Luggage drop-off & host greeting",
    ],
  },
  {
    id: "bathroom-essentials",
    label: "Bathroom & Essentials",
    summary: "2.5 bathrooms stocked with everyday comfort staples.",
    items: [
      "2 full bathrooms + 1 WC (2.5 total)",
      "Hot water & bidet",
      "Shampoo, conditioner & shower gel",
      "Body soap & hairdryer",
      "Step-free shower in Bathroom 1",
      "Cleaning products & caretaker support",
    ],
  },
  {
    id: "accessibility",
    label: "Accessibility",
    summary: "11 host-provided accessibility features reviewed by Airbnb.",
    items: [
      "Single-level ground-floor home",
      "Entrance wider than 32 in (81 cm)",
      "Disabled parking spot available",
      "Step-free entry, bedrooms & lounge",
      "Step-free kitchen, Bath 1 & WC",
      "Fixed grab bars & step-free shower",
    ],
  },
  {
    id: "safety",
    label: "Safety & Security",
    summary: "Transparent safety disclosures from the live Airbnb listing.",
    items: [
      "Smoke alarm installed",
      "Fire extinguisher on premises",
      "First aid kit available",
      "Window guards for family stays",
      "24/7 exterior CCTV (entry & backyard only)",
      "Gated residential neighbourhood",
    ],
    note: "Honest disclosure: Airbnb lists no carbon monoxide alarm at this property.",
  },
] as const;

export const EXPERIENCE_PROFILES = [
  {
    id: "families",
    title: "Family stays",
    detail: "Single-level ground-floor living with two bedrooms, a cot, high chair, window guards and step-free access for visiting parents and children.",
  },
  {
    id: "leisure",
    title: "Leisure trips",
    detail: "An unhurried residential base in Gomti Nagar to return to after discovering Lucknow’s heritage, gardens, markets and cafés.",
  },
  {
    id: "business",
    title: "Business & remote work",
    detail: "Dedicated workspace, Wi-Fi, Ethernet connection, 24/7 power backup and calm mornings without hotel lobby noise.",
  },
  {
    id: "longer-stays",
    title: "Longer visits",
    detail: "Suited to 28+ day stays with a full modular kitchen, in-unit washer, free dryer, wardrobe storage and caretaker assistance.",
  },
  {
    id: "lucknow-discovery",
    title: "Exploring Lucknow",
    detail: "Well-connected Patrakar Puram neighbourhood with everyday cafés, parks and rail access listed nearby.",
  },
  {
    id: "private-getaways",
    title: "Quiet private getaways",
    detail: "Exclusive ground-floor privacy with an independent entrance and outdoor courtyard corner — peaceful, residential and never shared.",
  },
] as const;

export const HOST_FACTS = {
  name: PROPERTY.host,
  role: "Superhost · Homemaker",
  tenure: "11 months hosting",
  responseRate: "100% response rate",
  responseTime: "Responds within an hour",
  verification: "Identity verified on Airbnb",
  caretakerNote: "On-site caretaker support (Mr. Anand) is noted by guests on Airbnb, and taxi coordination is offered through the host.",
  bio: "Shaped by a lifetime of welcoming house guests and steeped in the Lucknow tradition of mehmaan-nawaazi, Anushree hosts Manishree Residency as a genuine, cared-for private home rather than a scripted hotel stay.",
} as const;

export const LUCKNOW_DESTINATIONS = [
  {
    id: "bara-imambara",
    title: "Bara Imambara",
    category: "Historic Architecture",
    description: "One of Lucknow’s defining 18th-century architectural landmarks, known for its central hall and sweeping landscaped courtyard.",
    featured: true,
    hasPhoto: true,
  },
  {
    id: "gomti-nagar",
    title: "Gomti Nagar",
    category: "Your Neighbourhood",
    description: "A lively, green, well-connected residential district home to Patrakar Puram market, cafés, parks and local dining.",
    featured: false,
    hasPhoto: false,
  },
  {
    id: "ambedkar-park",
    title: "Ambedkar Memorial Park",
    category: "Public Landmark",
    description: "A monumental sandstone park and promenade in Gomti Nagar celebrating open plazas, colonnades and sculpture.",
    featured: false,
    hasPhoto: false,
  },
  {
    id: "hazratganj",
    title: "Hazratganj",
    category: "Heritage Quarter",
    description: "Lucknow’s storied central shopping boulevard, famed for colonial-era arcades, evening strolls and classic bakeries.",
    featured: false,
    hasPhoto: false,
  },
  {
    id: "awadhi-culture",
    title: "Awadhi Food & Craft",
    category: "Local Culture",
    description: "From slow-cooked regional cuisine to delicate Chikankari embroidery, Lucknow rewards curious, unhurried explorers.",
    featured: false,
    hasPhoto: false,
  },
] as const;

export const ACCESSIBILITY_HIGHLIGHTS = [
  "Single-level ground-floor residence with no interior stairs required",
  "Step-free entrance wider than 32 in (81 cm) with disabled parking spot",
  "Step-free access across both bedrooms, lounge, kitchen, Bathroom 1 and WC",
  "Fixed grab bars and step-free shower in Bathroom 1",
] as const;

export const CONNECTIVITY_HIGHLIGHTS = [
  "Patrakar Puram market, cafés and everyday essentials in the immediate area",
  "Gomti Nagar railway station noted in the official Airbnb listing",
  "Free on-premises parking for one vehicle plus EV and e-bike chargers",
] as const;

/**
 * Authoritative Phase 04 property data structures for /the-stay.
 * Every field traces directly to the live Airbnb listing audit (25 Dec 2026)
 * and @manishreeresidency Instagram highlights (space naming only).
 */

export const STAY_SHOWCASE_SLOTS = [
  {
    id: "the-lounge",
    label: "The Lounge",
    airbnbCategory: "Living room",
    airbnbPhotoCount: 12,
    tone: "lounge",
    summary: "Generous seating & dining room in the heart of the ground floor",
    featured: true,
    photoSrc: undefined as string | undefined,
    photoAlt: undefined as string | undefined,
  },
  {
    id: "sun-room",
    label: "The Sun Room",
    airbnbCategory: "Bedroom 1",
    airbnbPhotoCount: 7,
    tone: "sun",
    summary: "1 double bed & 1 cot · step-free access",
    featured: false,
    photoSrc: undefined as string | undefined,
    photoAlt: undefined as string | undefined,
  },
  {
    id: "sky-room",
    label: "The Sky Room",
    airbnbCategory: "Bedroom 2",
    airbnbPhotoCount: 7,
    tone: "sky",
    summary: "1 double bed & 1 cot · calm retreat",
    featured: false,
    photoSrc: undefined as string | undefined,
    photoAlt: undefined as string | undefined,
  },
  {
    id: "the-kitchen",
    label: "The Kitchen",
    airbnbCategory: "Full kitchen & kitchenette",
    airbnbPhotoCount: 12,
    tone: "kitchen",
    summary: "Modular kitchen · fridge, oven, coffee maker",
    featured: false,
    photoSrc: undefined as string | undefined,
    photoAlt: undefined as string | undefined,
  },
  {
    id: "the-courtyard",
    label: "The Courtyard & Exterior",
    airbnbCategory: "Back garden & exteriors",
    airbnbPhotoCount: 9,
    tone: "courtyard",
    summary: "Courtyard outlook, outdoor seating & independent entrance",
    featured: false,
    photoSrc: undefined as string | undefined,
    photoAlt: undefined as string | undefined,
  },
] as const;

export const SLEEPING_ARRANGEMENTS = [
  {
    id: "sun-room",
    name: "The Sun Room",
    airbnbLabel: "Bedroom 1",
    beds: "1 double bed · 1 cot",
    detail: "Private bedroom inside the ground-floor residence with step-free access and room-darkening blinds.",
    tone: "sun",
    photoSrc: undefined as string | undefined,
  },
  {
    id: "sky-room",
    name: "The Sky Room",
    airbnbLabel: "Bedroom 2",
    beds: "1 double bed · 1 cot",
    detail: "Second restful bedroom featuring step-free access, wardrobe storage, safe and fresh bed linen.",
    tone: "sky",
    photoSrc: undefined as string | undefined,
  },
  {
    id: "the-lounge",
    name: "The Lounge",
    airbnbLabel: "Additional bedding",
    beds: "2 floor mattresses (widget) · up to 4 extra beds noted in description",
    detail: "Extra sleeping setup is arranged through the host; confirm exact count and ₹1,000/night extra-bed charge before arrival.",
    tone: "lounge",
    photoSrc: undefined as string | undefined,
  },
] as const;

export type StayAmenityItem = {
  label: string;
  status: "available" | "unavailable" | "upon-request";
  detail?: string;
};

export type StayAmenityGroup = {
  id: string;
  title: string;
  items: readonly StayAmenityItem[];
};

/**
 * 11 complete categorized amenity groups reflecting the 71 items listed on
 * Airbnb (verified 25 Dec 2026), clearly separating available, unavailable,
 * and upon-request/chargeable items.
 */
export const STAY_AMENITY_GROUPS: readonly StayAmenityGroup[] = [
  {
    id: "bathroom",
    title: "Bathroom",
    items: [
      { label: "2 full bathrooms + 1 WC (2.5 total)", status: "available" },
      { label: "Hot water & bidet", status: "available" },
      { label: "Shampoo, conditioner & shower gel", status: "available" },
      { label: "Body soap & hairdryer", status: "available" },
      { label: "Cleaning products", status: "available" },
      { label: "Step-free shower & grab bars (Bathroom 1)", status: "available" },
    ],
  },
  {
    id: "bedroom-laundry",
    title: "Bedroom & Laundry",
    items: [
      { label: "Washing machine", status: "available" },
      { label: "Free dryer (in unit)", status: "available" },
      { label: "Bed linen, extra pillows & blankets", status: "available" },
      { label: "Room-darkening blinds", status: "available" },
      { label: "Essentials, hangers & clothes storage", status: "available" },
      { label: "Iron & clothes drying rack", status: "available" },
      { label: "Safe", status: "available" },
    ],
  },
  {
    id: "entertainment",
    title: "Entertainment & Family",
    items: [
      { label: "Television", status: "available" },
      { label: "Books & reading material", status: "available" },
      { label: "Cot (in bedrooms)", status: "available" },
      { label: "High chair", status: "available" },
      { label: "Window guards", status: "available" },
      { label: "Yoga mat", status: "available" },
    ],
  },
  {
    id: "climate",
    title: "Heating & Cooling",
    items: [
      { label: "Air conditioning", status: "available" },
      { label: "Ceiling fans", status: "available" },
      { label: "Heating", status: "available" },
    ],
  },
  {
    id: "internet-office",
    title: "Internet & Workspace",
    items: [
      { label: "Wi-Fi", status: "available" },
      { label: "Ethernet connection", status: "available" },
      { label: "Dedicated workspace", status: "available" },
      { label: "24/7 power backup", status: "available" },
    ],
  },
  {
    id: "kitchen-dining",
    title: "Kitchen & Dining",
    items: [
      { label: "Full modular kitchen & dining table", status: "available" },
      { label: "Refrigerator, mini fridge & freezer", status: "available" },
      { label: "Microwave, oven & cooker", status: "available" },
      { label: "Toaster, kettle & blender", status: "available" },
      { label: "Pour-over coffee maker & coffee", status: "available" },
      { label: "Rice cooker & breadmaker", status: "available" },
      { label: "Waste compactor, cookware, crockery & wine glasses", status: "available" },
      { label: "Non-vegetarian cooking in kitchen", status: "unavailable", detail: "Not permitted by house rules" },
      { label: "Meals / refreshments", status: "unavailable", detail: "Not included with the stay" },
    ],
  },
  {
    id: "outdoor",
    title: "Outdoor Areas & Location",
    items: [
      { label: "Courtyard view", status: "available" },
      { label: "Patio / balcony & outdoor furniture", status: "available" },
      { label: "Private backyard utility area", status: "available" },
      { label: "Launderette nearby", status: "available" },
    ],
  },
  {
    id: "parking-facilities",
    title: "Parking & Facilities",
    items: [
      { label: "Independent private entrance", status: "available" },
      { label: "Free on-premises parking (1 vehicle)", status: "available" },
      { label: "Free on-street & off-premises parking", status: "available" },
      { label: "EV charger", status: "available" },
      { label: "E-bike charger", status: "available" },
      { label: "Solar panels & gated community", status: "available" },
      { label: "Single-level home (no stairs)", status: "available" },
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility (Airbnb-reviewed)",
    items: [
      { label: "Disabled parking spot", status: "available" },
      { label: "Step-free guest entrance (>32 in / 81 cm wide)", status: "available" },
      { label: "Step-free access: Bedroom 1 & Bedroom 2", status: "available" },
      { label: "Step-free access: Lounge & Full kitchen", status: "available" },
      { label: "Step-free access: Full Bathroom 1 & WC", status: "available" },
      { label: "Fixed grab bars & step-free shower (Bath 1)", status: "available" },
    ],
  },
  {
    id: "safety",
    title: "Safety & Security",
    items: [
      { label: "Smoke alarm", status: "available" },
      { label: "Fire extinguisher", status: "available" },
      { label: "First aid kit", status: "available" },
      { label: "Exterior CCTV 24/7 (entry/exit & backyard only)", status: "available" },
      { label: "Carbon monoxide alarm", status: "unavailable", detail: "Listed as not available on Airbnb" },
    ],
  },
  {
    id: "guest-services",
    title: "Guest Services & Add-ons",
    items: [
      { label: "Host greets you & luggage drop-off", status: "available" },
      { label: "Caretaker & housekeeping support", status: "available" },
      { label: "Long-term stays (28+ days)", status: "available" },
      { label: "Extra bed / floor mattress", status: "upon-request", detail: "₹1,000 per extra bed per night (per listing)" },
      { label: "Caretaker utensil cleaning", status: "upon-request", detail: "₹100 per day (per listing)" },
      { label: "Green gas usage", status: "upon-request", detail: "Billed on actual user charges" },
      { label: "Driver bed in parking area + washroom", status: "upon-request", detail: "₹700 per night (per listing)" },
      { label: "Taxi coordination", status: "upon-request", detail: "Facilitated via host / Mr. Shailendra" },
    ],
  },
] as const;

export const HOUSE_RULES_VERIFIED = [
  { label: "Check-in", value: "After 2:00 pm" },
  { label: "Check-out", value: "Before 10:00 am" },
  { label: "Maximum overnight guests", value: "8 guests (entire residence)" },
  { label: "Booking type", value: "Complete ground-floor stay only — no individual room bookings" },
  { label: "Smoking / vaping", value: "Not permitted indoors (incl. e-cigarettes)" },
  { label: "Pets", value: "Not allowed" },
  { label: "Parties, events & filming", value: "Not permitted; residential / families only" },
  { label: "Quiet hours", value: "10:00 pm – 9:00 am (no loud music)" },
  { label: "Kitchen cooking rule", value: "Non-vegetarian cooking is not allowed; outside non-veg food allowed if waste is cleared" },
  { label: "Identification", value: "Valid government-issued ID with address proof required on arrival (preferably Aadhaar both sides)" },
  { label: "Visitors & late nights", value: "No unauthorised guests; late-night entry/exit discouraged unless essential" },
  { label: "HOA parking & checkout", value: "Limit vehicles outside; switch off appliances, bin trash, hand keys to caretaker 15 min prior" },
] as const;

export const RULES_TO_CONFIRM = [
  "Early check-in or late check-out availability",
  "Exact extra-bedding setup for 5–8 guests (widget lists 2 floor mattresses; description notes up to 4)",
  "Specific mobility dimensions beyond the >32 in entrance listed on Airbnb",
  "Current cancellation schedule for your exact travel dates",
] as const;

export const GUEST_ACCESS_ITEMS = [
  {
    title: "Exclusive ground-floor portion",
    detail: "Your booking covers the entire ground floor of the bungalow — both bedrooms, The Lounge, The Kitchen and 2.5 bathrooms.",
    kind: "exclusive" as const,
  },
  {
    title: "Independent entrance & porch",
    detail: "Dedicated guest entry with free on-premises parking for one vehicle and EV / e-bike charging access.",
    kind: "exclusive" as const,
  },
  {
    title: "Backyard utility & courtyard outlook",
    detail: "Airbnb describes a courtyard view and private backyard utility area alongside patio seating.",
    kind: "exclusive" as const,
  },
  {
    title: "Exterior monitoring & privacy",
    detail: "24/7 exterior CCTV covers entry/exit and backyard only — never indoor spaces. Exact street address is shared after booking.",
    kind: "note" as const,
  },
] as const;

export const SPACE_EDITORIAL_EXTENDED = [
  {
    id: "sun-room",
    number: "01",
    name: "The Sun Room",
    category: "Bedroom · Named on Instagram",
    airbnbLabel: "Bedroom 1 on Airbnb",
    tone: "sun",
    description:
      "A calm, daylight-oriented bedroom forming one of the two private sleeping spaces within the ground-floor residence. Built for restful mornings rather than hotel-room formality.",
    features: [
      "1 double bed & 1 cot (verified on Airbnb)",
      "Room-darkening blinds & fresh bed linen",
      "Step-free bedroom access",
      "Booked together with the entire residence",
    ],
    photoCount: 7,
    photoSrc: undefined as string | undefined,
  },
  {
    id: "sky-room",
    number: "02",
    name: "The Sky Room",
    category: "Bedroom · Named on Instagram",
    airbnbLabel: "Bedroom 2 on Airbnb",
    tone: "sky",
    description:
      "The second private bedroom in the residence, shaped for unhurried evenings and practical comfort across short city breaks or extended stays in Lucknow.",
    features: [
      "1 double bed & 1 cot (verified on Airbnb)",
      "Clothes storage, hangers & in-room safe",
      "Step-free bedroom access",
      "Never rented separately from the home",
    ],
    photoCount: 7,
    photoSrc: undefined as string | undefined,
  },
  {
    id: "the-lounge",
    number: "03",
    name: "The Lounge",
    category: "Shared Living & Dining",
    airbnbLabel: "Living room on Airbnb",
    tone: "lounge",
    description:
      "The generous central gathering room where families settle in together — connecting comfortably to both bedrooms, the kitchen and the ground-floor entry.",
    features: [
      "Soft seating, dining table & television",
      "Dedicated workspace, Wi-Fi & Ethernet",
      "Air conditioning, ceiling fans & heating",
      "Additional floor mattresses arranged via host",
    ],
    photoCount: 12,
    photoSrc: undefined as string | undefined,
  },
  {
    id: "the-kitchen",
    number: "04",
    name: "The Kitchen",
    category: "Full Modular Kitchen",
    airbnbLabel: "Full kitchen & kitchenette on Airbnb",
    tone: "kitchen",
    description:
      "A working modular kitchen stocked for unhurried home cooking — giving families and long-stay guests freedom from daily restaurant runs.",
    features: [
      "Fridge, mini fridge, freezer, oven & microwave",
      "Cooker, toaster, kettle, blender & rice cooker",
      "Pour-over coffee maker, cookware & wine glasses",
      "Rule: non-vegetarian cooking is not permitted",
    ],
    photoCount: 12,
    photoSrc: undefined as string | undefined,
  },
  {
    id: "the-courtyard",
    number: "05",
    name: "The Courtyard",
    category: "Outdoor Detail & Utility",
    airbnbLabel: "Back garden & exteriors on Airbnb",
    tone: "courtyard",
    description:
      "A quieter outdoor corner bringing greenery, airflow and everyday practicality — paired with front-porch parking and a private backyard utility area.",
    features: [
      "Courtyard outlook & outdoor furniture",
      "Private backyard utility area",
      "Independent entrance & porch parking (1 car)",
      "Exterior CCTV monitors entry & backyard only",
    ],
    photoCount: 9,
    photoSrc: undefined as string | undefined,
  },
] as const;
