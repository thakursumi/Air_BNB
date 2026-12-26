"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResilientImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  objectPosition?: string;
  className?: string;
  imageClassName?: string;
  fill?: boolean;
}

export function ResilientImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  objectPosition = "center",
  className,
  imageClassName,
  fill = true,
}: ResilientImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--mr-ivory-deep)] p-4 text-center text-[var(--mr-ink-muted)]",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff size={20} strokeWidth={1.4} aria-hidden="true" />
        <span className="font-sans text-[12px]">Image could not load</span>
        <button
          type="button"
          className="inline-flex min-h-9 items-center gap-1.5 border border-[var(--mr-border)] bg-[var(--mr-cream)] px-3 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--mr-espresso)] hover:border-[var(--mr-terracotta-deep)]"
          onClick={(event) => {
            event.stopPropagation();
            setFailed(false);
            setLoaded(false);
            setAttempt((a) => a + 1);
          }}
        >
          <RotateCcw size={12} strokeWidth={1.6} aria-hidden="true" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  return (
    <span className={cn("relative block h-full w-full overflow-hidden", className)}>
      {!loaded && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[var(--mr-ivory-deep)] motion-safe:animate-pulse"
        />
      )}
      <Image
        key={`${src}-${attempt}`}
        src={src}
        alt={alt}
        {...(fill ? { fill: true } : { width, height })}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        unoptimized
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={cn(
          "object-cover transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-standard)]",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName,
        )}
      />
    </span>
  );
}
