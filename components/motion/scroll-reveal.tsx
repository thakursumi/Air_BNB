"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight, zero-dependency scroll reveal honoring prefers-reduced-motion.
 * Content remains visible if JS/observers are unavailable or before hydration;
 * when mounted below the fold on capable browsers, applies a gentle opacity +
 * translateY settle using Phase 01 motion tokens.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const reveal = () => {
      setState("visible");
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const rect = node.getBoundingClientRect();
    // Elements already in or above the viewport stay immediately visible.
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    const frame = window.requestAnimationFrame(() => setState("hidden"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 140px 0px" },
    );
    const onScroll = () => {
      if (node.getBoundingClientRect().top < window.innerHeight + 140) {
        reveal();
      }
    };
    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      data-reveal={state}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("mr-reveal", className)}
    >
      {children}
    </Tag>
  );
}
