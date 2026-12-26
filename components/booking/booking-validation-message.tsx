import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function BookingValidationMessage({
  message,
  className,
}: {
  message?: string;
  className?: string;
}) {
  if (!message) return null;
  return (
    <p
      role="alert"
      aria-live="polite"
      className={cn(
        "flex items-start gap-2 border-l-2 border-[var(--mr-error)] bg-[var(--mr-error-bg)] px-3 py-2.5 font-sans text-[12px] leading-snug text-[var(--mr-error)]",
        className,
      )}
    >
      <AlertCircle size={15} strokeWidth={1.7} aria-hidden="true" className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}
