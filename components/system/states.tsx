import * as React from "react";
import { AlertCircle, ImageOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function SkeletonLoader({
  className,
  label = "Loading content",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "motion-safe:animate-pulse bg-[var(--mr-ivory-deep)]",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function EmptyState({
  eyebrow,
  title,
  description,
  action,
  icon,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[260px] flex-col items-start justify-center gap-3 border border-[var(--mr-border)] bg-[var(--mr-ivory-deep)] p-8 md:p-12",
        className,
      )}
    >
      <span className="text-[var(--mr-terracotta)]" aria-hidden="true">
        {icon ?? <ImageOff size={22} strokeWidth={1.4} />}
      </span>
      {eyebrow && (
        <p className="m-0 font-sans text-[length:var(--text-eyebrow)] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--mr-terracotta-deep)]">
          {eyebrow}
        </p>
      )}
      <h3 className="m-0 font-serif text-[clamp(26px,3.2vw,38px)] font-normal leading-tight text-[var(--mr-espresso)]">
        {title}
      </h3>
      <p className="m-0 max-w-[48ch] font-sans text-[length:var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--mr-ink-secondary)]">
        {description}
      </p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description,
  action,
  className,
}: {
  title?: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-2.5 border-l-2 border-[var(--mr-error)] bg-[var(--mr-error-bg)] px-5 py-4 text-[var(--mr-error)]",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <AlertCircle size={18} strokeWidth={1.6} aria-hidden="true" />
        <p className="m-0 font-sans text-[length:var(--text-body-sm)] font-semibold">
          {title}
        </p>
      </div>
      <p className="m-0 font-sans text-[length:var(--text-ui)] leading-relaxed text-[var(--mr-espresso)]">
        {description}
      </p>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}

export function LoadingState({
  label = "Loading…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-2.5 font-sans text-[length:var(--text-body-sm)] text-[var(--mr-ink-muted)]",
        className,
      )}
    >
      <Loader2
        size={16}
        strokeWidth={1.6}
        aria-hidden="true"
        className="motion-safe:animate-spin text-[var(--mr-terracotta-deep)]"
      />
      <span>{label}</span>
    </div>
  );
}
