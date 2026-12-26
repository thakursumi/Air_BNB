import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

type ButtonSize = "sm" | "md" | "lg";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-[11px]",
  md: "min-h-12 px-6 text-[11px]",
  lg: "min-h-[54px] px-7 text-[12px]",
};

const baseButtonClasses =
  "inline-flex items-center justify-center gap-3 rounded-none border font-sans font-semibold uppercase tracking-[0.09em] transition-[background-color,border-color,color,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mr-focus-ring)] disabled:cursor-not-allowed disabled:opacity-55 motion-safe:hover:-translate-y-0.5 cursor-pointer whitespace-nowrap";

export interface SystemButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  asChild?: boolean;
}

export function PrimaryButton({
  className,
  size = "md",
  asChild = false,
  type = "button",
  ...props
}: SystemButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      type={asChild ? undefined : type}
      className={cn(
        baseButtonClasses,
        sizeClasses[size],
        "border-transparent bg-[var(--mr-terracotta-deep)] text-[#fffaf5] hover:bg-[var(--mr-terracotta-hover)]",
        className,
      )}
      {...props}
    />
  );
}

export function SecondaryButton({
  className,
  size = "md",
  tone = "light",
  asChild = false,
  type = "button",
  ...props
}: SystemButtonProps & { tone?: "light" | "dark" }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      type={asChild ? undefined : type}
      className={cn(
        baseButtonClasses,
        sizeClasses[size],
        tone === "dark"
          ? "border-[var(--mr-border-inverse-strong)] bg-transparent text-[var(--mr-cream)] hover:border-[var(--mr-cream)] hover:bg-[var(--mr-cream)] hover:text-[var(--mr-espresso)]"
          : "border-transparent bg-[var(--mr-espresso)] text-[var(--mr-cream)] hover:bg-[var(--mr-terracotta-deep)]",
        className,
      )}
      {...props}
    />
  );
}

export interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: "default" | "light";
  asChild?: boolean;
  external?: boolean;
}

export function TextLink({
  className,
  tone = "default",
  asChild = false,
  external = false,
  children,
  ...props
}: TextLinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      {...(external && !asChild
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cn(
        "group inline-flex min-h-10 items-center gap-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] transition-[color,gap] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mr-focus-ring)]",
        tone === "light"
          ? "text-[var(--mr-cream)] hover:text-[var(--mr-peach)]"
          : "text-[var(--mr-terracotta-deep)] hover:text-[var(--mr-espresso)]",
        className,
      )}
      {...props}
    >
      {children}
      {external && !asChild && (
        <span className="sr-only"> (opens in a new tab)</span>
      )}
    </Comp>
  );
}

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "outline" | "ghost" | "inverse";
  size?: "sm" | "md" | "lg";
}

export function IconButton({
  label,
  variant = "outline",
  size = "md",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  const dims = { sm: "size-10", md: "size-11", lg: "size-12" }[size];
  const variants = {
    outline:
      "border border-[var(--mr-border)] bg-transparent text-[var(--mr-espresso)] hover:border-[var(--mr-terracotta-deep)] hover:text-[var(--mr-terracotta-deep)]",
    ghost:
      "border border-transparent bg-transparent text-[var(--mr-espresso)] hover:bg-[var(--mr-ivory-deep)]",
    inverse:
      "border border-[var(--mr-border-inverse-strong)] bg-[rgba(44,31,27,0.3)] text-[var(--mr-cream)] hover:bg-[rgba(44,31,27,0.72)]",
  }[variant];

  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,border-color,color,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mr-focus-ring)] disabled:cursor-not-allowed disabled:opacity-50",
        dims,
        variants,
        className,
      )}
      {...props}
    />
  );
}

export interface BookingCTAProps {
  href: string;
  children?: React.ReactNode;
  variant?: "primary" | "dark" | "outline-light";
  size?: ButtonSize;
  className?: string;
  trackingLabel?: string;
}

export function BookingCTA({
  href,
  children = "Check availability on Airbnb",
  variant = "primary",
  size = "md",
  className,
  trackingLabel,
}: BookingCTAProps) {
  const variantClass =
    variant === "dark"
      ? "border-transparent bg-[var(--mr-espresso)] text-[var(--mr-cream)] hover:bg-[var(--mr-terracotta-deep)]"
      : variant === "outline-light"
        ? "border-[var(--mr-border-inverse-strong)] bg-transparent text-[var(--mr-cream)] hover:border-[var(--mr-cream)] hover:bg-[var(--mr-cream)] hover:text-[var(--mr-espresso)]"
        : "border-transparent bg-[var(--mr-terracotta-deep)] text-[#fffaf5] hover:bg-[var(--mr-terracotta-hover)]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-booking-cta={trackingLabel ?? "airbnb"}
      className={cn(baseButtonClasses, sizeClasses[size], variantClass, className)}
    >
      <span>{children}</span>
      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
      <span className="sr-only"> (opens Airbnb in a new tab)</span>
    </a>
  );
}
