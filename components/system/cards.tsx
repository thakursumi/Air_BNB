import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { ResponsiveImage, type ResponsiveImageProps } from "./media";

export interface PropertyCardProps {
  index?: string;
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  href?: string;
  image?: Omit<ResponsiveImageProps, "className" | "ratio"> & {
    ratio?: ResponsiveImageProps["ratio"];
  };
  className?: string;
}

export function PropertyCard({
  index,
  eyebrow,
  title,
  description,
  note,
  href,
  image,
  className,
}: PropertyCardProps) {
  const body = (
    <div className="flex h-full flex-col gap-4 border border-[var(--mr-border)] bg-[var(--mr-cream)] p-6 transition-[border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-standard)] group-hover:border-[var(--mr-terracotta-warm)] group-hover:shadow-[var(--shadow-card)]">
      {image && (
        <ResponsiveImage
          {...image}
          ratio={image.ratio ?? "card"}
          className="-mx-6 -mt-6 mb-2"
        />
      )}
      <div className="flex items-center justify-between gap-3">
        <span className="font-sans text-[length:var(--text-eyebrow)] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--mr-terracotta-deep)]">
          {eyebrow}
        </span>
        {index && (
          <span className="font-serif text-[17px] italic text-[var(--mr-terracotta)]">
            {index}
          </span>
        )}
      </div>
      <h3 className="m-0 font-serif text-[length:var(--text-h3)] font-normal leading-[1.08] text-[var(--mr-espresso)]">
        {title}
      </h3>
      <p className="m-0 font-sans text-[length:var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--mr-ink-secondary)]">
        {description}
      </p>
      <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--mr-border-subtle)] pt-4">
        <span className="font-sans text-[length:var(--text-caption)] leading-snug text-[var(--mr-ink-muted)]">
          {note ?? "Part of the complete private residence"}
        </span>
        {href && (
          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
            className="shrink-0 text-[var(--mr-terracotta-deep)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mr-focus-ring)]",
          className,
        )}
      >
        {body}
      </Link>
    );
  }

  return <article className={cn("h-full", className)}>{body}</article>;
}

export interface AmenityItemProps {
  index?: string;
  icon?: React.ReactNode;
  title: string;
  detail: string;
  className?: string;
}

export function AmenityItem({
  index,
  icon,
  title,
  detail,
  className,
}: AmenityItemProps) {
  return (
    <article
      className={cn(
        "relative flex min-h-[196px] flex-col gap-3 border border-[var(--mr-border)] bg-[var(--mr-cream)] p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="text-[var(--mr-terracotta)]"
          aria-hidden={icon ? undefined : true}
        >
          {icon ?? "✳"}
        </span>
        {index && (
          <span className="font-sans text-[length:var(--text-eyebrow)] tracking-[0.12em] text-[var(--mr-ink-muted)]">
            {index}
          </span>
        )}
      </div>
      <h3 className="m-0 mt-auto font-serif text-[24px] font-normal leading-[1.1] text-[var(--mr-espresso)]">
        {title}
      </h3>
      <p className="m-0 max-w-[26ch] font-sans text-[length:var(--text-ui)] leading-[1.6] text-[var(--mr-ink-secondary)]">
        {detail}
      </p>
    </article>
  );
}

export interface ReviewCardProps {
  quote?: string;
  rating: number;
  reviewCount?: number;
  source: string;
  verifiedAt?: string;
  attribution?: string;
  className?: string;
}

export function ReviewCard({
  quote,
  rating,
  reviewCount,
  source,
  verifiedAt,
  attribution,
  className,
}: ReviewCardProps) {
  return (
    <figure
      className={cn(
        "m-0 flex flex-col gap-4 border border-[var(--mr-border)] bg-[var(--mr-cream)] p-6",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1.5 text-[var(--mr-terracotta-deep)]"
          aria-label={`Rated ${rating} out of 5`}
        >
          <Star size={15} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
          <span className="font-sans text-[length:var(--text-body-sm)] font-semibold">
            {rating.toFixed(2)} / 5
          </span>
        </div>
        <span className="font-sans text-[length:var(--text-eyebrow)] uppercase tracking-[var(--tracking-eyebrow)] text-[var(--mr-ink-muted)]">
          {source}
        </span>
      </div>
      {quote ? (
        <blockquote className="m-0 font-serif text-[24px] leading-[1.22] text-[var(--mr-espresso)]">
          “{quote}”
        </blockquote>
      ) : (
        <p className="m-0 font-serif text-[24px] leading-[1.22] text-[var(--mr-espresso)]">
          Verified guest summary across {reviewCount ?? 0} stays.
        </p>
      )}
      <figcaption className="mt-auto border-t border-[var(--mr-border-subtle)] pt-3 font-sans text-[length:var(--text-caption)] text-[var(--mr-ink-muted)]">
        {[
          attribution,
          reviewCount ? `${reviewCount} reviews` : null,
          verifiedAt ? `checked ${verifiedAt}` : null,
        ]
          .filter(Boolean)
          .join(" · ")}
      </figcaption>
    </figure>
  );
}
