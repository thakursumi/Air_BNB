import { PROPERTY } from "./site-data";

export type DestinationCategoryId =
  | "heritage"
  | "food-culture"
  | "shopping"
  | "parks"
  | "nearby"
  | "transport";

export type DestinationFilterId = "all" | DestinationCategoryId;

export interface DestinationItem {
  id: string;
  name: string;
  category: DestinationCategoryId;
  categoryLabel: string;
  area: string;
  description: string;
  practicalNote: string;
  mapQuery: string;
  tone: "heritage" | "culture" | "shopping" | "parks" | "nearby" | "transport";
  featuredOnHome?: boolean;
  photoSrc?: string;
  photoAlt?: string;
  photoCredit?: string;
  photoLicenseUrl?: string;
  photoSourceUrl?: string;
  sourceLabel: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface DestinationCategoryMeta {
  id: DestinationFilterId;
  label: string;
}

export const PUBLIC_NEIGHBOURHOOD_ANCHOR = {
  label: PROPERTY.location,
  mapQuery: "Patrakar Puram, Gomti Nagar, Lucknow, Uttar Pradesh, India",
  privacyNote:
    "Map and links anchor to the public Patrakar Puram, Gomti Nagar neighbourhood — never the private residence gate or street address. Exact arrival details are shared by Airbnb after booking.",
} as const;

export const DESTINATION_CATEGORIES: readonly DestinationCategoryMeta[] = [
  { id: "all", label: "All Places" },
  { id: "heritage", label: "Heritage" },
  { id: "food-culture", label: "Food & Culture" },
  { id: "shopping", label: "Shopping" },
  { id: "parks", label: "Parks" },
  { id: "nearby", label: "Nearby Essentials" },
  { id: "transport", label: "Transport" },
] as const;

export const LUCKNOW_HERO_PHOTO = {
  src: "/images/location/bara-imambara.jpg",
  alt: "Panoramic view of Bara Imambara complex and lawns in Lucknow, Uttar Pradesh.",
  width: 2938,
  height: 973,
  title: "Bara Imambara, Lucknow",
  credit: "Photo by Mukerjee · Wikimedia Commons · CC BY 2.5 · used unchanged",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Bara-imambara.jpg",
  licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
} as const;

/**
 * Centralized verified Lucknow destination dataset (25 December 2026).
 * Strictly omits unverified distances, travel times, opening hours, ticket prices,
 * and private residence coordinates.
 */
export const DESTINATIONS: readonly DestinationItem[] = [
  {
    id: "bara-imambara",
    name: "Bara Imambara",
    category: "heritage",
    categoryLabel: "Heritage & Architecture",
    area: "Old Lucknow",
    description:
      "Built in 1784 by Nawab Asaf-ud-Daula, famed for its pillarless central arched hall, upper-floor Bhool Bhulaiya maze and historic stepwell (Baoli).",
    practicalNote: "Check current entry hours, ticketing and guide policies before visiting.",
    mapQuery: "Bara Imambara, Lucknow, Uttar Pradesh",
    tone: "heritage",
    featuredOnHome: true,
    photoSrc: LUCKNOW_HERO_PHOTO.src,
    photoAlt: LUCKNOW_HERO_PHOTO.alt,
    photoCredit: LUCKNOW_HERO_PHOTO.credit,
    photoSourceUrl: LUCKNOW_HERO_PHOTO.sourceUrl,
    photoLicenseUrl: LUCKNOW_HERO_PHOTO.licenseUrl,
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "rumi-darwaza",
    name: "Rumi Darwaza",
    category: "heritage",
    categoryLabel: "Heritage & Architecture",
    area: "Old Lucknow",
    description:
      "A towering sixty-foot Awadhi gateway constructed alongside Bara Imambara in 1784, recognized globally as the architectural emblem of Lucknow.",
    practicalNote: "An active heritage thoroughfare; evening lighting is a popular viewing time.",
    mapQuery: "Rumi Darwaza, Lucknow, Uttar Pradesh",
    tone: "heritage",
    photoSrc: "/images/location/rumi-darwaza-golden.webp",
    photoAlt: "Wide sunlit architectural view of the sixty-foot Rumi Darwaza gateway in Old Lucknow.",
    photoCredit: "Rishabhgpt · Wikimedia Commons · CC BY-SA 4.0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Rumi_Darwaza_-_DSC2797-01.jpg",
    photoLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "chota-imambara",
    name: "Chota Imambara",
    category: "heritage",
    categoryLabel: "Heritage & Architecture",
    area: "Hussainabad, Old Lucknow",
    description:
      "Commissioned in 1838 by Nawab Muhammad Ali Shah, celebrated for ornate calligraphy, gilt mirrors and chandeliers across a serene courtyard.",
    practicalNote: "Often paired with Bara Imambara and Rumi Darwaza; verify visitor timings locally.",
    mapQuery: "Chota Imambara, Lucknow, Uttar Pradesh",
    tone: "heritage",
    photoSrc: "/images/location/chota-imambara-aerial.webp",
    photoAlt: "Elevated golden-hour view along the reflecting pool and symmetrical pavilions of Chota Imambara.",
    photoCredit: "Aounaqvi · Wikimedia Commons · CC BY-SA 4.0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Chota_Imambada.jpg",
    photoLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "the-residency",
    name: "The Residency",
    category: "heritage",
    categoryLabel: "Heritage & Museum",
    area: "Central Lucknow",
    description:
      "Preserved brick ruins and landscaped gardens documenting the 1857 Siege of Lucknow, accompanied by an on-site historical museum.",
    practicalNote: "Check museum weekly closure days and current visitor timings before setting out.",
    mapQuery: "The Residency, Lucknow, Uttar Pradesh",
    tone: "heritage",
    photoSrc: "/images/location/the-residency.webp",
    photoAlt: "Preserved 19th-century brick ruins and arched facade of The Residency framed by lawns in Lucknow.",
    photoCredit: "Saptarshi Pal · Wikimedia Commons · CC BY-SA 4.0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:The_Residency_Lucknow,_Uttar_Pradesh.jpg",
    photoLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceLabel: "Incredible India",
    sourceUrl: "https://www.incredibleindia.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "chowk",
    name: "Chowk",
    category: "food-culture",
    categoryLabel: "Food & Culture",
    area: "Old Lucknow",
    description:
      "One of Lucknow’s oldest quarters, lined with narrow lanes, Chikankari embroidery workshops and storied traditional eateries.",
    practicalNote: "Pedestrian-heavy heritage lanes; app-based autos or walking work best once parked.",
    mapQuery: "Chowk, Lucknow, Uttar Pradesh",
    tone: "culture",
    sourceLabel: "Lucknow District Portal",
    sourceUrl: "https://lucknow.nic.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "awadhi-culture",
    name: "Awadhi Food & Chikankari",
    category: "food-culture",
    categoryLabel: "Local Culture",
    area: "City-wide (Old Lucknow & Hazratganj)",
    description:
      "From slow-cooked regional specialties to delicate shadow-work Chikankari needlecraft, Lucknow’s culinary and textile traditions shape the city.",
    practicalNote: "City experiences only — Manishree Residency does not include meals or guided tours.",
    mapQuery: "Chikankari market, Chowk, Lucknow",
    tone: "culture",
    featuredOnHome: true,
    photoSrc: "/images/lifestyle/chikankari-artisan.webp",
    photoAlt: "Documentary photograph of artisan hands stitching delicate Chikankari embroidery in window light.",
    photoCredit: "Bundleofemotions · Wikimedia Commons · CC BY-SA 4.0 · warm tone WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Chikankari_of_lucknow.jpg",
    photoLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "hazratganj",
    name: "Hazratganj",
    category: "shopping",
    categoryLabel: "Heritage Quarter & Shopping",
    area: "Central Lucknow",
    description:
      "Lucknow’s storied central promenade uniting colonial-era arcades, bookstores, cafés, local eateries and traditional evening strolls (Ganjing).",
    practicalNote: "Well-connected via the Hazratganj station on Lucknow Metro’s Red Line.",
    mapQuery: "Hazratganj, Lucknow, Uttar Pradesh",
    tone: "shopping",
    featuredOnHome: true,
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "aminabad",
    name: "Aminabad",
    category: "shopping",
    categoryLabel: "Traditional Market",
    area: "Central / Old Lucknow",
    description:
      "A bustling Nawabi-era bazaar prized for textiles, wedding apparel, books, jewellery and long-established street-food stalls.",
    practicalNote: "Peak crowds occur late afternoon and evenings; confirm market hours on arrival.",
    mapQuery: "Aminabad Market, Lucknow, Uttar Pradesh",
    tone: "shopping",
    sourceLabel: "Lucknow District Portal",
    sourceUrl: "https://lucknow.nic.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "phoenix-palassio",
    name: "Phoenix Palassio",
    category: "shopping",
    categoryLabel: "Contemporary Retail",
    area: "Gomti Nagar Extension",
    description:
      "A large contemporary mall featuring neo-classical interiors, national and international retail, dining courts and a multiplex cinema.",
    practicalNote: "Useful for indoor shopping, family dining or rainy-day leisure.",
    mapQuery: "Phoenix Palassio, Gomti Nagar Extension, Lucknow",
    tone: "shopping",
    sourceLabel: "Official venue listing",
    sourceUrl: "https://www.phoenixpalassio.com/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "lulu-mall",
    name: "Lulu Mall Lucknow",
    category: "shopping",
    categoryLabel: "Contemporary Retail",
    area: "Amar Shaheed Path / Sultanpur Road",
    description:
      "Major retail and family entertainment destination offering a hypermarket, fashion brands, a large food court and indoor amusement zones.",
    practicalNote: "Parking and traffic vary on weekends; check route via Google Maps before departing.",
    mapQuery: "Lulu Mall, Lucknow, Uttar Pradesh",
    tone: "shopping",
    sourceLabel: "Google Maps public place",
    sourceUrl: "https://www.google.com/maps/search/?api=1&query=Lulu+Mall+Lucknow",
    verifiedAt: "2026-12-25",
  },
  {
    id: "ambedkar-park",
    name: "Ambedkar Memorial Park",
    category: "parks",
    categoryLabel: "Public Landmark & Park",
    area: "Gomti Nagar",
    description:
      "Monumental red-and-white Rajasthan sandstone memorial complex featuring wide promenades, grand colonnades, domes and bronze galleries.",
    practicalNote: "Expansive outdoor plazas; mornings and late afternoons offer softer sunlight.",
    mapQuery: "Ambedkar Memorial Park, Gomti Nagar, Lucknow",
    tone: "parks",
    featuredOnHome: true,
    photoSrc: "/images/location/ambedkar-park-colonnade.webp",
    photoAlt: "Illuminated sandstone domes and colonnade pillars reflected on the plaza of Ambedkar Memorial Park in Gomti Nagar.",
    photoCredit: "AJ12119 · Wikimedia Commons · CC BY-SA 4.0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:BR_Ambedkar_Park,_Gomti_Nagar,_Lucknow.jpg",
    photoLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "janeshwar-mishra-park",
    name: "Janeshwar Mishra Park",
    category: "parks",
    categoryLabel: "Urban Park",
    area: "Gomti Nagar",
    description:
      "One of Asia’s largest landscaped urban parks, offering cycling and walking loops, themed gardens, lawns and water bodies.",
    practicalNote: "Spacious for family walks and morning runs; verify park timings locally.",
    mapQuery: "Janeshwar Mishra Park, Gomti Nagar, Lucknow",
    tone: "parks",
    photoSrc: "/images/location/janeshwar-pavilion.webp",
    photoAlt: "Carved Mughal-style sandstone arch pavilion framed by lush green foliage inside Janeshwar Mishra Park, Lucknow.",
    photoCredit: "Gkm563 · Wikimedia Commons · CC0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Carved_Mughal-style_sandstone_arch_in_Janeshwar_Mishra_Park_pavilion,_Lucknow.jpg",
    photoLicenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceLabel: "UP Tourism",
    sourceUrl: "https://www.uptourism.gov.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "lohia-park",
    name: "Dr. Ram Manohar Lohia Park",
    category: "parks",
    categoryLabel: "Neighbourhood Park",
    area: "Gomti Nagar",
    description:
      "Well-kept green park with shaded walking tracks, open lawns, a lake area and outdoor exercise zones favoured by local residents.",
    practicalNote: "Calm green break inside Gomti Nagar; check current entry rules at the gate.",
    mapQuery: "Dr Ram Manohar Lohia Park, Gomti Nagar, Lucknow",
    tone: "parks",
    sourceLabel: "Lucknow District Portal",
    sourceUrl: "https://lucknow.nic.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "gomti-riverfront",
    name: "Gomti Riverfront",
    category: "parks",
    categoryLabel: "Waterfront Promenade",
    area: "Gomti Riverbank",
    description:
      "Landscaped waterfront walkways, lawns and cycling tracks running along the Gomti River, popular for relaxed evening breezes.",
    practicalNote: "Open public promenade; carry water and check live route traffic during peak hours.",
    mapQuery: "Gomti Riverfront Park, Lucknow",
    tone: "parks",
    photoSrc: "/images/location/gomti-river-boat.webp",
    photoAlt: "Calm daylight view along the Gomti River with a moored wooden boat and bridges in Lucknow.",
    photoCredit: "ThrillPill03 · Wikimedia Commons · CC0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Boat_parked_on_the_shore_of_Gomti_river,_Lucknow.jpg",
    photoLicenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceLabel: "Lucknow District Portal",
    sourceUrl: "https://lucknow.nic.in/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "patrakar-puram",
    name: "Patrakar Puram Market",
    category: "nearby",
    categoryLabel: "Your Neighbourhood",
    area: "Patrakar Puram, Gomti Nagar",
    description:
      "The public neighbourhood centre referenced on the official Airbnb listing — home to everyday shops, cafés, bakeries and pharmacies.",
    practicalNote: "Public neighbourhood area only, not turn-by-turn directions to the residence.",
    mapQuery: "Patrakar Puram Market, Gomti Nagar, Lucknow",
    tone: "nearby",
    featuredOnHome: true,
    sourceLabel: "Official Airbnb listing",
    sourceUrl: "https://www.airbnb.co.in/rooms/1590674098743485986",
    verifiedAt: "2026-12-25",
  },
  {
    id: "gomti-nagar-station",
    name: "Gomti Nagar Railway Station",
    category: "transport",
    categoryLabel: "Railway Terminal",
    area: "Gomti Nagar",
    description:
      "Local rail terminal serving express and passenger routes on Lucknow’s eastern side, noted as a nearby landmark on the official Airbnb listing.",
    practicalNote: "Not on the operational North–South Metro Red Line; connect via road cabs or autos.",
    mapQuery: "Gomti Nagar Railway Station, Lucknow",
    tone: "transport",
    sourceLabel: "Official Airbnb listing",
    sourceUrl: "https://www.airbnb.co.in/rooms/1590674098743485986",
    verifiedAt: "2026-12-25",
  },
  {
    id: "charbagh-station",
    name: "Charbagh Railway Station",
    category: "transport",
    categoryLabel: "Main Rail Hub",
    area: "Charbagh, Central Lucknow",
    description:
      "Lucknow’s principal historic railway station (and Lucknow Junction), directly linked to an underground station on the Lucknow Metro Red Line.",
    practicalNote: "Multi-modal hub connecting Indian Railways, metro, buses and ride-hailing cabs.",
    mapQuery: "Charbagh Railway Station, Lucknow",
    tone: "transport",
    photoSrc: "/images/location/charbagh-station.webp",
    photoAlt: "Illuminated red-and-ivory Indo-Saracenic domes of Lucknow's historic Charbagh Railway Station at night.",
    photoCredit: "Shuklaji.Ashish · Wikimedia Commons · CC BY-SA 4.0 · resized WebP",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Charbagh_Station_building_in_Yellow_colour.jpg",
    photoLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceLabel: "UPMRC / Indian Railways",
    sourceUrl: "https://www.upmetrorail.com/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "lucknow-airport",
    name: "Chaudhary Charan Singh International Airport",
    category: "transport",
    categoryLabel: "International Airport",
    area: "Amausi, South Lucknow",
    description:
      "Primary commercial airport serving Lucknow, linked directly at Terminal 2 to the operational Lucknow Metro Red Line.",
    practicalNote: "Use live map apps for traffic-dependent road times. No complimentary airport pickup is claimed by this stay.",
    mapQuery: "Chaudhary Charan Singh International Airport, Lucknow",
    tone: "transport",
    sourceLabel: "UPMRC / Airport public info",
    sourceUrl: "https://www.upmetrorail.com/",
    verifiedAt: "2026-12-25",
  },
  {
    id: "lucknow-metro",
    name: "Lucknow Metro (Red Line)",
    category: "transport",
    categoryLabel: "Rapid Transit",
    area: "Airport ↔ Munshipulia (21 stations)",
    description:
      "North–South corridor operated by UPMRC linking CCS International Airport, Charbagh, Hazratganj and Munshipulia.",
    practicalNote: "Gomti Nagar requires a short road transfer to/from Red Line stations such as Hazratganj or Badshahnagar. Verify operating hours on UPMRC.",
    mapQuery: "Hazratganj Metro Station, Lucknow",
    tone: "transport",
    sourceLabel: "UPMRC",
    sourceUrl: "https://www.upmetrorail.com/",
    verifiedAt: "2026-12-25",
  },
] as const;

export const CULTURE_NOTES = [
  {
    id: "awadhi-cuisine",
    title: "Awadhi culinary heritage",
    summary:
      "Lucknow is celebrated across India for slow-simmered gravies, aromatic breads and delicate desserts found throughout Chowk, Aminabad and Hazratganj.",
    note: "Outside dining is independent of the residence; non-vegetarian cooking is not permitted inside the homestay kitchen.",
    photoSrc: "/images/lifestyle/awadhi-gulab-jamun.webp",
    photoAlt: "Golden pistachio-dusted Gulab Jamun in a glass bowl — illustrative regional dessert.",
    photoCredit: "UlrikeZimmermann · Wikimedia Commons · CC BY-SA 4.0",
  },
  {
    id: "chikankari",
    title: "Chikankari hand embroidery",
    summary:
      "Intricate white-on-pastel shadow-work needlecraft traditionally practised by artisans in Old Lucknow markets and showcased in Hazratganj boutiques.",
    note: "Ask local vendors about hand-embroidered versus machine-finished pieces before purchasing.",
    photoSrc: "/images/lifestyle/chikankari-blockprint.webp",
    photoAlt: "Lucknow artisan hands stamping paisley Chikankari motifs with a wooden block.",
    photoCredit: "Shyam Kumar verma clicks · Wikimedia Commons · CC0",
  },
  {
    id: "ganjing",
    title: "Evening strolls & architecture",
    summary:
      "From the Victorian-era arcades of Hazratganj to the wide stone plazas of Gomti Nagar, Lucknow invites unhurried exploration after afternoon heat softens.",
    note: "These are independent city experiences; Manishree Residency does not operate guided tours.",
    photoSrc: "/images/location/rumi-darwaza-close.webp",
    photoAlt: "Symmetrical view of the scalloped upper arch of Rumi Darwaza in Old Lucknow.",
    photoCredit: "Mayank Mishra 0 · Wikimedia Commons · CC BY-SA 4.0",
  },
] as const;

export interface SuggestedItinerary {
  id: string;
  title: string;
  pace: string;
  stopIds: readonly string[];
  note: string;
}

export const SUGGESTED_ITINERARIES: readonly SuggestedItinerary[] = [
  {
    id: "heritage-day",
    title: "One-Day Heritage Route",
    pace: "Flexible suggestion · Old & Central Lucknow",
    stopIds: ["bara-imambara", "rumi-darwaza", "chota-imambara", "the-residency"],
    note: "Start early to enjoy monument lawns comfortably and check museum closure days in advance.",
  },
  {
    id: "food-craft",
    title: "Food, Craft & Bazaars",
    pace: "Flexible suggestion · Markets & culture",
    stopIds: ["chowk", "aminabad", "hazratganj"],
    note: "Carry comfortable footwear for narrow lanes and leave space for an evening walk in Hazratganj.",
  },
  {
    id: "family-parks",
    title: "Family Leisure & Green Spaces",
    pace: "Flexible suggestion · Easy outdoor pace",
    stopIds: ["ambedkar-park", "janeshwar-mishra-park", "gomti-riverfront"],
    note: "Best paced around morning shade or sunset skies; travel times vary by traffic.",
  },
  {
    id: "gomti-nagar-slow",
    title: "Gomti Nagar Slow Day",
    pace: "Flexible suggestion · Close to neighbourhood",
    stopIds: ["patrakar-puram", "lohia-park", "phoenix-palassio"],
    note: "Easy blend of everyday cafés, shaded walking paths and contemporary dining without crossing town.",
  },
] as const;

export function getGoogleMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getGoogleMapsEmbedUrl(query: string, zoom = 13): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}

export function getHomePreviewDestinations(): readonly DestinationItem[] {
  const order = [
    "bara-imambara",
    "patrakar-puram",
    "ambedkar-park",
    "hazratganj",
    "awadhi-culture",
  ] as const;
  return order
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter((d): d is DestinationItem => Boolean(d));
}
