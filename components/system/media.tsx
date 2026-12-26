import Image from "next/image";
import { cn } from "@/lib/utils";

export type AspectRatioKey =
  | "hero-portrait"
  | "editorial"
  | "card"
  | "landscape"
  | "panorama"
  | "square";

const ratioClasses: Record<AspectRatioKey, string> = {
  "hero-portrait": "aspect-[4/5]",
  editorial: "aspect-[3/4]",
  card: "aspect-[4/3]",
  landscape: "aspect-[3/2]",
  panorama: "aspect-[21/9]",
  square: "aspect-square",
};

export interface ResponsiveImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  ratio?: AspectRatioKey;
  priority?: boolean;
  veil?: "none" | "light" | "strong";
  caption?: string;
  disclosure?: string;
  objectPosition?: string;
  className?: string;
  imageClassName?: string;
}

export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  sizes,
  ratio = "editorial",
  priority = false,
  veil = "none",
  caption,
  disclosure,
  objectPosition = "center",
  className,
  imageClassName,
}: ResponsiveImageProps) {
  const showFooter = Boolean(caption || disclosure);

  return (
    <figure
      className={cn(
        "relative m-0 overflow-hidden bg-[var(--mr-champagne)]",
        ratioClasses[ratio],
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        unoptimized
        style={{ objectPosition }}
        className={cn(
          "h-full w-full object-cover transition-transform duration-[var(--duration-editorial)] ease-[var(--ease-gentle)] motion-safe:hover:scale-[1.025]",
          imageClassName,
        )}
      />
      {veil !== "none" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              veil === "strong"
                ? "var(--mr-overlay-veil-strong)"
                : "var(--mr-overlay-veil-light)",
          }}
        />
      )}
      {showFooter && (
        <figcaption
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1 px-5 pb-4 pt-12 text-[var(--mr-cream)]"
          style={{
            background:
              veil === "none" ? "var(--mr-overlay-veil-light)" : undefined,
          }}
        >
          {caption && (
            <span className="font-serif text-[20px] leading-tight">
              {caption}
            </span>
          )}
          {disclosure && (
            <small className="font-sans text-[11px] leading-snug tracking-[0.04em] text-[#f3e8de]">
              {disclosure}
            </small>
          )}
        </figcaption>
      )}
    </figure>
  );
}
