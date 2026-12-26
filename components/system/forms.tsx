import * as React from "react";
import { cn } from "@/lib/utils";

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactElement<{
    id?: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
    className?: string;
  }>;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  className,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="font-sans text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[var(--tracking-eyebrow)] text-[var(--mr-ink-muted)]"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--mr-terracotta-deep)]">
            *
          </span>
        )}
      </label>
      {React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
        className: cn(
          "min-h-11 w-full rounded-none border border-[var(--mr-border-strong)] bg-[var(--mr-paper)] px-3 py-2.5 font-sans text-[16px] md:text-[14px] text-[var(--mr-espresso)] placeholder:text-[var(--mr-placeholder)] focus-visible:border-[var(--mr-terracotta-deep)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--mr-focus-ring)]",
          error && "border-[var(--mr-error)] bg-[var(--mr-error-bg)]",
          children.props.className,
        ),
      })}
      {hint && !error && (
        <p id={hintId} className="m-0 font-sans text-[length:var(--text-caption)] text-[var(--mr-ink-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="m-0 font-sans text-[length:var(--text-caption)] font-medium text-[var(--mr-error)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
