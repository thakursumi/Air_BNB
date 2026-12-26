import { MEDIA_ASSETS, getMediaById, type MediaAsset } from "@/lib/media-library";

export type EditorialImage = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  label: string;
  category: "Details" | "Lucknow";
  credit?: string;
  sourceUrl?: string;
  licenseUrl?: string;
};

function toEditorialImage(asset: MediaAsset): EditorialImage {
  return {
    id: asset.id,
    src: asset.src,
    width: asset.width,
    height: asset.height,
    title: asset.title,
    alt: asset.alt,
    label: asset.caption,
    category: asset.category === "Lucknow" ? "Lucknow" : "Details",
    credit: asset.classification === "destination" ? asset.sourceAttribution : undefined,
    sourceUrl: asset.sourceUrl,
    licenseUrl: asset.licenseUrl,
  };
}

export const ATMOSPHERE_IMAGES: EditorialImage[] = MEDIA_ASSETS
  .filter((asset) => asset.classification === "editorial-illustrative")
  .map(toEditorialImage);

const baraAsset = getMediaById("bara-imambara")!;
export const LUCKNOW_IMAGE: EditorialImage = toEditorialImage(baraAsset);

export const PROPERTY_PHOTO_CATEGORIES = [
  "Bedrooms",
  "Living Room",
  "Kitchen",
  "Courtyard",
] as const;

export type HeroSlide = {
  id: string;
  src: string;
  mobileSrc?: string;
  width: number;
  height: number;
  alt: string;
  spaceLabel: string;
  caption: string;
  objectPosition?: string;
  isIllustrative?: boolean;
};

/**
 * Owner-approved original property photography sequence for the homepage hero slider.
 * Derived directly from MEDIA_ASSETS (`actual-property` + `featured`). Adding 2+
 * approved property photos automatically activates the crossfade hero carousel.
 */
export const HERO_PROPERTY_SLIDES: HeroSlide[] = MEDIA_ASSETS
  .filter((asset) => asset.classification === "actual-property" && asset.featured)
  .map((asset) => ({
    id: asset.id,
    src: asset.src,
    mobileSrc: asset.mobileSrc,
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
    spaceLabel: asset.category,
    caption: asset.title,
    objectPosition: asset.objectPosition,
    isIllustrative: false,
  }));

const heroFallbackAsset = getMediaById("hero-sanctuary-desktop")!;
export const HERO_FALLBACK_MEDIA: HeroSlide = {
  id: "hero-sanctuary-editorial",
  src: heroFallbackAsset.src,
  mobileSrc: heroFallbackAsset.mobileSrc,
  width: heroFallbackAsset.width,
  height: heroFallbackAsset.height,
  alt: heroFallbackAsset.alt,
  spaceLabel: "Editorial concept",
  caption: "Editorial sanctuary concept · AI-generated · not a residence photo",
  objectPosition: heroFallbackAsset.objectPosition,
  isIllustrative: true,
};

/**
 * Clearly-labeled editorial concept visuals for space inspiration cards.
 * Kept strictly separate from verified `actual-property` photographs.
 */
export const SPACE_CONCEPT_MEDIA: Record<
  "the-lounge" | "sun-room" | "sky-room" | "the-kitchen" | "the-courtyard",
  {
    src: string;
    thumbSrc: string;
    width: number;
    height: number;
    thumbWidth: number;
    alt: string;
    badge: string;
    caption: string;
    objectPosition?: string;
    credit?: string;
    sourceUrl?: string;
    licenseUrl?: string;
  }
> = {
  "the-lounge": {
    src: "/images/spaces/lounge-concept.webp",
    thumbSrc: "/images/thumbs/lounge-concept.webp",
    width: 1344,
    height: 756,
    thumbWidth: 540,
    alt: "Editorial concept of a serene warm beige linen sofa beside a brass lamp and travertine side table.",
    badge: "Concept mood",
    caption: "Lounge-inspired concept · AI-generated · not a residence photo",
    objectPosition: "52% 55%",
  },
  "sun-room": {
    src: "/images/spaces/sun-room-sunrise.webp",
    thumbSrc: "/images/thumbs/sun-room-sunrise.webp",
    width: 1152,
    height: 864,
    thumbWidth: 500,
    alt: "Editorial concept of golden sunrise light across champagne linen bedding and sheer muslin curtains.",
    badge: "Concept mood",
    caption: "Sun Room-inspired concept · AI-generated · not a residence photo",
    objectPosition: "48% 54%",
  },
  "sky-room": {
    src: "/images/spaces/sky-room-wide.webp",
    thumbSrc: "/images/thumbs/sky-room-wide.webp",
    width: 1344,
    height: 756,
    thumbWidth: 540,
    alt: "Editorial concept of a calm airy bedroom in chalk ivory and dusty sage-slate linen with diffused daylight.",
    badge: "Concept mood",
    caption: "Sky Room-inspired concept · AI-generated · not a residence photo",
    objectPosition: "52% 52%",
  },
  "the-kitchen": {
    src: "/images/spaces/kitchen-morning-table.webp",
    thumbSrc: "/images/thumbs/kitchen-morning-table.webp",
    width: 1152,
    height: 864,
    thumbWidth: 500,
    alt: "Editorial concept of stoneware mugs, ceramic pitcher, figs and flatbread on a sunlit wooden table.",
    badge: "Concept mood",
    caption: "Kitchen table concept · AI-generated · meals not included",
    objectPosition: "50% 55%",
  },
  "the-courtyard": {
    src: "/images/location/plumeria-lucknow.webp",
    thumbSrc: "/images/thumbs/plumeria-lucknow.webp",
    width: 1200,
    height: 904,
    thumbWidth: 500,
    alt: "White plumeria blossoms framed by green foliage photographed in Janeshwar Mishra Park, Lucknow.",
    badge: "Botanical mood",
    caption: "Lucknow greenery · Gkm563 · Wikimedia Commons · CC0",
    objectPosition: "50% 50%",
    credit: "Gkm563 · Wikimedia Commons · CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:White_Plumeria_flowers_blooming_in_Janeshwar_Mishra_Park,_Lucknow.jpg",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
};

export const GALLERY_IMAGES: EditorialImage[] = [
  ...ATMOSPHERE_IMAGES,
  LUCKNOW_IMAGE,
];
