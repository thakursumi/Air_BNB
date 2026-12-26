import * as React from "react";
import { cn } from "@/lib/utils";

export type SectionTone =
  | "ivory"
  | "ivory-deep"
  | "cream"
  | "champagne"
  | "espresso"
  | "olive";

const toneClasses: Record<SectionTone, string> = {
  ivory: "bg-[var(--mr-ivory)] text-[var(--mr-espresso)]",
  "ivory-deep": "bg-[var(--mr-ivory-deep)] text-[var(--mr-espresso)]",
  cream: "bg-[var(--mr-cream)] text-[var(--mr-espresso)]",
  champagne: "bg-[var(--mr-champagne)] text-[var(--mr-espresso)]",
  espresso: "bg-[var(--mr-espresso)] text-[var(--mr-cream)]",
  olive: "bg-[var(--mr-olive)] text-[var(--mr-cream)]",
};

const spacingClasses = {
  none: "",
  sm: "py-[var(--space-section-sm)]",
  md: "py-[var(--space-section)]",
  lg: "py-[var(--space-section-lg)]",
};

export interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  tone?: SectionTone;
  spacing?: keyof typeof spacingClasses;
  width?: "prose" | "md" | "lg" | "xl" | "max" | "full";
  innerClassName?: string;
}

const widthClasses = {
  prose: "max-w-[var(--container-prose)]",
  md: "max-w-[var(--container-md)]",
  lg: "max-w-[var(--container-lg)]",
  xl: "max-w-[var(--container-xl)]",
  max: "max-w-[var(--container-max)]",
  full: "max-w-none",
};

export function SectionContainer({
  as = "section",
  tone = "ivory",
  spacing = "md",
  width = "max",
  className,
  innerClassName,
  children,
  ...props
}: SectionContainerProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "px-[var(--page-pad)]",
        toneClasses[tone],
        spacingClasses[spacing],
        className,
      )}
      {...props}
    >
      <div className={cn("mx-auto w-full", widthClasses[width], innerClassName)}>
        {children}
      </div>
    </Tag>
  );
}

export interface SectionHeadingProps {
  as?: "h1" | "h2" | "h3";
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  as = "h2",
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const Heading = as;
  const headingSize =
    as === "h1"
      ? "text-[length:var(--text-h1)] leading-[var(--leading-hero)] tracking-[var(--tracking-display)]"
      : as === "h3"
        ? "text-[length:var(--text-h3)] leading-[var(--leading-heading)] tracking-[var(--tracking-heading)]"
        : "text-[length:var(--text-h2)] leading-[var(--leading-display)] tracking-[var(--tracking-display)]";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "m-0 font-sans text-[length:var(--text-eyebrow)] font-semibold uppercase leading-[1.45] tracking-[var(--tracking-eyebrow)]",
            tone === "dark"
              ? "text-[var(--mr-peach-soft)]"
              : "text-[var(--mr-terracotta-deep)]",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "m-0 font-serif font-normal",
          headingSize,
          tone === "dark"
            ? "[&_em]:text-[var(--mr-peach)] [&_em]:font-normal"
            : "[&_em]:text-[var(--mr-terracotta)] [&_em]:font-normal",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "m-0 max-w-[54ch] font-sans text-[length:var(--text-body)] leading-[var(--leading-body)]",
            tone === "dark"
              ? "text-[var(--mr-cream-muted)]"
              : "text-[var(--mr-ink-secondary)]",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export interface ResponsiveGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4;
  gap?: "none" | "sm" | "md" | "lg";
}

const colClasses = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const gapClasses = {
  none: "gap-0",
  sm: "gap-4",
  md: "gap-6 md:gap-8",
  lg: "gap-8 md:gap-12",
};

export function ResponsiveGrid({
  columns = 3,
  gap = "md",
  className,
  ...props
}: ResponsiveGridProps) {
  return (
    <div
      className={cn("grid", colClasses[columns], gapClasses[gap], className)}
      {...props}
    />
  );
}
