import { ArrowUpRight, Award, Star } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { GuestReviewCard } from "@/components/trust/guest-review-card";
import { ReviewsExplorerDialog } from "@/components/trust/reviews-explorer-dialog";
import {
  APPROVED_TESTIMONIALS,
  TRUST_RATING,
  TRUST_SUB_RATINGS,
  TRUST_THEMES,
} from "@/lib/trust";

export function HomeReviews() {
  return (
    <section className="home-reviews" aria-labelledby="reviews-title">
      <div className="home-shell">
        <ScrollReveal className="home-reviews-top">
          <div className="home-reviews-score-block">
            <p className="home-eyebrow is-olive">Verified {TRUST_RATING.sourceName} reputation</p>
            <h2 id="reviews-title" className="home-reviews-headline">
              <span className="home-reviews-number">
                <Star size={32} fill="currentColor" strokeWidth={1} aria-hidden="true" />
                {TRUST_RATING.overall.toFixed(2)}
              </span>
              <em>out of {TRUST_RATING.scale} across {TRUST_RATING.reviewCount} stays.</em>
            </h2>
            <p className="home-reviews-meta">
              <Award size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>
                {TRUST_RATING.recognition.join(" · ")} · Verified {TRUST_RATING.verifiedLabel}
              </span>
            </p>
            <div className="trust-reviews-actions">
              <a
                href={TRUST_RATING.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-booking-cta="reviews-section"
                className="home-cta-outline-light"
              >
                <span>Read All {TRUST_RATING.reviewCount} Reviews on Airbnb</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                <span className="sr-only"> (opens Airbnb in a new tab)</span>
              </a>
              {APPROVED_TESTIMONIALS.length > 0 && (
                <ReviewsExplorerDialog reviews={APPROVED_TESTIMONIALS} />
              )}
            </div>
          </div>

          <div className="home-reviews-breakdown" aria-label="Airbnb category sub-ratings">
            <p className="home-reviews-sublabel">
              Category scores on official listing (out of {TRUST_RATING.scale})
            </p>
            <ul className="subrating-list">
              {TRUST_SUB_RATINGS.map((item) => (
                <li key={item.label} className="subrating-row">
                  <span className="subrating-label">{item.label}</span>
                  <span
                    className="subrating-track"
                    role="meter"
                    aria-label={`${item.label} rating`}
                    aria-valuemin={0}
                    aria-valuemax={TRUST_RATING.scale}
                    aria-valuenow={item.score}
                    aria-valuetext={`${item.score.toFixed(1)} out of ${TRUST_RATING.scale}`}
                  >
                    <span
                      className="subrating-fill"
                      style={{ width: `${(item.score / TRUST_RATING.scale) * 100}%` }}
                    />
                  </span>
                  <strong className="subrating-value">{item.score.toFixed(1)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal className="home-reviews-tags-row" delay={90}>
          <div className="trust-tags-header">
            <span className="home-reviews-sublabel">Most mentioned themes</span>
            <span className="trust-tags-caption">
              Aggregate Airbnb mention counts — summaries, not direct quotes
            </span>
          </div>
          <ul className="mention-tags" aria-label="Verified guest mention counts">
            {TRUST_THEMES.map((tag) => (
              <li key={tag.label} className="mention-tag">
                <span>{tag.label}</span>
                <strong>{tag.count}</strong>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        {APPROVED_TESTIMONIALS.length > 0 ? (
          <div className="trust-review-grid">
            {APPROVED_TESTIMONIALS.slice(0, 6).map((review) => (
              <GuestReviewCard key={review.id} review={review} variant="dark" />
            ))}
          </div>
        ) : (
          <p className="trust-honesty-note">
            Individual guest quotations are intentionally omitted here until written reuse permission is logged.{" "}
            {TRUST_RATING.endorsementDisclaimer}
          </p>
        )}
      </div>
    </section>
  );
}
