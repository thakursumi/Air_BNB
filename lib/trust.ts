import {
  AIRBNB_URL,
  GUEST_MENTION_TAGS,
  HOST_FACTS,
  INSTAGRAM_URL,
  PROPERTY,
  REVIEW_SUB_RATINGS,
  SITE_URL,
  STAY_AMENITY_GROUPS,
} from "./site-data";

export type ReviewCategoryId =
  | "Cleanliness"
  | "Accuracy"
  | "Check-in"
  | "Communication"
  | "Location"
  | "Value";

export interface ApprovedTestimonial {
  id: string;
  guestDisplayName: string;
  quote: string;
  stayPeriod: string;
  rating?: number;
  source: "Airbnb";
  sourceUrl: string;
  permissionGrantedAt: string;
  categories: readonly ReviewCategoryId[];
  stayContext?: string;
  avatarSrc?: string;
  avatarApproved?: boolean;
}

export interface TrustRatingRecord {
  overall: number;
  scale: number;
  reviewCount: number;
  verifiedAt: string;
  verifiedLabel: string;
  syncMode: "manual";
  sourceName: string;
  sourceUrl: string;
  recognition: readonly string[];
  endorsementDisclaimer: string;
}

/**
 * Single centralized trust source of truth (Phase 07).
 * Manually maintained — never falsely represented as live or auto-synced.
 */
export const TRUST_RATING: TrustRatingRecord = {
  overall: PROPERTY.rating,
  scale: 5,
  reviewCount: PROPERTY.reviewCount,
  verifiedAt: PROPERTY.listingVerifiedAt,
  verifiedLabel: PROPERTY.listingVerifiedLabel,
  syncMode: "manual",
  sourceName: "Airbnb",
  sourceUrl: AIRBNB_URL,
  recognition: [
    PROPERTY.guestFavouriteTopPercent,
    ...(PROPERTY.superhost ? ["Superhost"] : []),
  ],
  endorsementDisclaimer:
    "Manually verified from the official Airbnb listing — not live-synced. Manishree Residency is an independent website and is not endorsed by Airbnb.",
};

export const TRUST_SUB_RATINGS = REVIEW_SUB_RATINGS;

export const TRUST_THEMES = GUEST_MENTION_TAGS;

/**
 * Strictly empty until the owner obtains and logs written reuse permission
 * for individual guest quotations (see docs/31_GUEST_REVIEW_DATA_VERIFICATION.md).
 */
export const APPROVED_TESTIMONIALS: readonly ApprovedTestimonial[] = [];

export interface HostProfile {
  name: string;
  role: string;
  tenure: string;
  responseRate: string;
  responseTime: string;
  verification: string;
  languages: readonly string[] | undefined;
  photoSrc: string | undefined;
  photoAlt: string | undefined;
  photoApproved: boolean;
  caretakerNote: string;
  bio: string;
  philosophy: string;
  limitationsNote: string;
  officialUrl: string;
}

export const HOST_PROFILE: HostProfile = {
  name: HOST_FACTS.name,
  role: HOST_FACTS.role,
  tenure: HOST_FACTS.tenure,
  responseRate: HOST_FACTS.responseRate,
  responseTime: HOST_FACTS.responseTime,
  verification: HOST_FACTS.verification,
  // Intentionally undefined until verified directly from Airbnb or owner.
  languages: undefined,
  photoSrc: undefined,
  photoAlt: undefined,
  photoApproved: false,
  caretakerNote: HOST_FACTS.caretakerNote,
  bio: HOST_FACTS.bio,
  philosophy:
    "Hosting here is shaped around quiet domestic warmth: thoughtful preparation before arrival, practical ground-floor comfort, and space to make the home your own.",
  limitationsNote:
    "Verified host profile stats as displayed on Airbnb on 25 December 2026. This stay does not advertise 24/7 concierge service, guaranteed instant replies, or complimentary meals.",
  officialUrl: AIRBNB_URL,
};

export interface AmenitySummaryStats {
  groupCount: number;
  totalItems: number;
  availableCount: number;
  uponRequestCount: number;
  unavailableCount: number;
  airbnbListedTotal: number;
  verifiedLabel: string;
}

/**
 * Exact item counts derived directly from STAY_AMENITY_GROUPS (zero guesses).
 */
export function getAmenitySummaryStats(): AmenitySummaryStats {
  let availableCount = 0;
  let uponRequestCount = 0;
  let unavailableCount = 0;

  for (const group of STAY_AMENITY_GROUPS) {
    for (const item of group.items) {
      if (item.status === "available") availableCount += 1;
      else if (item.status === "upon-request") uponRequestCount += 1;
      else if (item.status === "unavailable") unavailableCount += 1;
    }
  }

  return {
    groupCount: STAY_AMENITY_GROUPS.length,
    totalItems: availableCount + uponRequestCount + unavailableCount,
    availableCount,
    uponRequestCount,
    unavailableCount,
    airbnbListedTotal: 71,
    verifiedLabel: PROPERTY.listingVerifiedLabel,
  };
}

/**
 * Factual JSON-LD @graph (Organization + WebSite + LodgingBusiness) aligned with
 * Google review-snippet guidelines: intentionally omits self-serving aggregateRating /
 * review markup copied from a third-party platform (Airbnb), private street address,
 * fake pricing, fake availability, or invented geographic coordinates.
 */
export function buildLodgingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: PROPERTY.name,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/brand/manishree-logo.png`,
          width: 100,
          height: 100,
        },
        sameAs: [AIRBNB_URL, INSTAGRAM_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: PROPERTY.name,
        url: SITE_URL,
        inLanguage: "en-IN",
        description:
          "Independent website for Manishree Residency, a private ground-floor homestay in Patrakar Puram, Gomti Nagar, Lucknow.",
        publisher: { "@id": `${SITE_URL}#organization` },
      },
      {
        "@type": "LodgingBusiness",
        "@id": `${SITE_URL}#lodging`,
        name: PROPERTY.name,
        description:
          "A private ground-floor residence in Patrakar Puram, Gomti Nagar, Lucknow with two bedrooms, lounge, modular kitchen and independent entrance.",
        url: SITE_URL,
        checkinTime: "14:00",
        checkoutTime: "10:00",
        numberOfRooms: PROPERTY.bedrooms,
        petsAllowed: false,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Private entrance", value: true },
          { "@type": "LocationFeatureSpecification", name: "Full modular kitchen", value: true },
          { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
          { "@type": "LocationFeatureSpecification", name: "Dedicated workspace", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free parking on premises", value: true },
          { "@type": "LocationFeatureSpecification", name: "EV charger", value: true },
          { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
          { "@type": "LocationFeatureSpecification", name: "Washing machine", value: true },
          { "@type": "LocationFeatureSpecification", name: "Step-free guest entrance", value: true },
          { "@type": "LocationFeatureSpecification", name: "Smoke alarm", value: true },
        ],
        sameAs: [AIRBNB_URL, INSTAGRAM_URL],
      },
    ],
  };
}
