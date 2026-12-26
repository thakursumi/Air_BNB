"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { AIRBNB_URL } from "@/lib/site-data";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log only generic non-PII diagnostic metadata; never display stack traces to guests.
    console.error("[app-error-boundary]", { digest: error.digest ?? "unknown" });
  }, [error.digest]);

  return (
    <main className="inner-page">
      <section className="section-pad py-24 md:py-32">
        <div className="mx-auto max-w-2xl border border-[var(--mr-border)] bg-[var(--mr-cream)] p-8 md:p-12">
          <p className="eyebrow">Something went wrong</p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-[var(--mr-espresso)]">
            A brief pause <em>at the doorway.</em>
          </h1>
          <p className="mt-4 font-sans text-[15px] leading-[1.7] text-[var(--mr-ink-secondary)]">
            We couldn’t display this section right now. You can try again, return to the home page, or view live availability directly on Airbnb.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={reset}
              className="button button-dark cursor-pointer"
            >
              <RotateCcw size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>Try again</span>
            </button>
            <Link href="/" className="home-cta-outline-dark inline-flex min-h-12 items-center border border-[var(--mr-border-strong)] px-6 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--mr-espresso)] hover:border-[var(--mr-espresso)]">
              Return home
            </Link>
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <span>Open Airbnb listing</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
