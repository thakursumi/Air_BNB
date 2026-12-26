"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import type { ApprovedTestimonial } from "@/lib/trust";
import { cn } from "@/lib/utils";

const TRUNCATE_THRESHOLD = 220;

interface GuestReviewCardProps {
  review: ApprovedTestimonial;
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Reusable review card for owner-authorized guest quotations only.
 * Never renders giant decorative quote marks or unapproved stock avatars.
 */
export function GuestReviewCard({
  review,
  variant = "dark",
  className,
}: GuestReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.quote.length > TRUNCATE_THRESHOLD;
  const displayedText =
    isLong && !expanded
      ? `${review.quote.slice(0, TRUNCATE_THRESHOLD).trimEnd()}…`
      : review.quote;

  const hasApprovedAvatar = Boolean(review.avatarSrc && review.avatarApproved);

  return (
    <article
      className={cn(
        "trust-review-card",
        variant === "light" ? "is-light" : "is-dark",
        className,
      )}
    >
      <header className="trust-review-head">
        {hasApprovedAvatar && review.avatarSrc ? (
          <div className="trust-review-avatar">
            <Image
              src={review.avatarSrc}
              alt={`${review.guestDisplayName}`}
              width={40}
              height={40}
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
        <div className="trust-review-author">
          <strong>{review.guestDisplayName}</strong>
          <span>
            {review.stayPeriod}
            {review.stayContext ? ` · ${review.stayContext}` : ""}
          </span>
        </div>
        {typeof review.rating === "number" && (
          <span
            className="trust-review-rating"
            aria-label={`Rated ${review.rating} out of 5`}
          >
            <Star size={13} fill="currentColor" strokeWidth={1.3} aria-hidden="true" />
            <span>{review.rating.toFixed(1)}</span>
          </span>
        )}
      </header>

      <blockquote className="trust-review-quote">
        <p>{displayedText}</p>
      </blockquote>

      <footer className="trust-review-foot">
        {isLong ? (
          <button
            type="button"
            className="trust-review-expand"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Show less" : "Read full note"}
          </button>
        ) : (
          <span className="trust-review-cat">
            {review.categories.slice(0, 2).join(" · ")}
          </span>
        )}
        <a
          href={review.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="trust-review-source"
        >
          <span>{review.source}</span>
          <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
          <span className="sr-only"> (opens original review on {review.source})</span>
        </a>
      </footer>
    </article>
  );
}
