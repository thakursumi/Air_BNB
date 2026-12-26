"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { GuestReviewCard } from "@/components/trust/guest-review-card";
import {
  TRUST_RATING,
  type ApprovedTestimonial,
  type ReviewCategoryId,
} from "@/lib/trust";
import { cn } from "@/lib/utils";

interface ReviewsExplorerDialogProps {
  reviews: readonly ApprovedTestimonial[];
  triggerLabel?: string;
}

/**
 * Only rendered when owner-approved testimonials exist (reviews.length > 0).
 * Never presents fake search results or non-functional filters publicly.
 */
export function ReviewsExplorerDialog({
  reviews,
  triggerLabel,
}: ReviewsExplorerDialogProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ReviewCategoryId | "All">("All");

  const availableCategories = useMemo(() => {
    const set = new Set<ReviewCategoryId>();
    reviews.forEach((r) => r.categories.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [reviews]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reviews.filter((r) => {
      const catOk = category === "All" || r.categories.includes(category);
      const textOk =
        !q ||
        r.quote.toLowerCase().includes(q) ||
        r.guestDisplayName.toLowerCase().includes(q) ||
        (r.stayContext?.toLowerCase().includes(q) ?? false);
      return catOk && textOk;
    });
  }, [reviews, query, category]);

  if (reviews.length === 0) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="home-cta-outline-light">
          <span>{triggerLabel ?? `Browse ${reviews.length} Approved Notes`}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85vh] max-w-[780px] flex-col gap-0 rounded-none border border-[var(--mr-border)] bg-[var(--mr-cream)] p-0 text-[var(--mr-espresso)] shadow-[var(--shadow-elevated)]">
        <DialogHeader className="border-b border-[var(--mr-border)] px-6 py-5 text-left">
          <DialogTitle className="font-serif text-[30px] font-normal leading-tight">
            Approved guest notes
          </DialogTitle>
          <DialogDescription className="font-sans text-[13px] text-[var(--mr-ink-muted)]">
            Showing {reviews.length} written-permission quotes · {TRUST_RATING.overall.toFixed(2)} / 5 across {TRUST_RATING.reviewCount} total reviews on {TRUST_RATING.sourceName} (verified {TRUST_RATING.verifiedLabel}).
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 border-b border-[var(--mr-border-subtle)] px-6 py-4">
          <label className="trust-search-field">
            <Search size={15} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only">Search approved guest notes</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search approved guest notes…"
            />
          </label>

          {availableCategories.length > 0 && (
            <div className="trust-filter-row" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={cn("trust-filter-chip", category === "All" && "is-active")}
                onClick={() => setCategory("All")}
              >
                All ({reviews.length})
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={cn("trust-filter-chip", category === cat && "is-active")}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {filtered.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map((review) => (
                <GuestReviewCard key={review.id} review={review} variant="light" />
              ))}
            </div>
          ) : (
            <div className="trust-empty-state" role="status">
              <p>No approved notes match your filter.</p>
              <button
                type="button"
                className="trust-filter-chip"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--mr-border)] bg-[var(--mr-ivory)] px-6 py-3.5">
          <span className="font-sans text-[12px] text-[var(--mr-ink-muted)]">
            {TRUST_RATING.endorsementDisclaimer}
          </span>
          <a
            href={TRUST_RATING.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="home-text-link"
          >
            <span>All {TRUST_RATING.reviewCount} reviews on Airbnb</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
