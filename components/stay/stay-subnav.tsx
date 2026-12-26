"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "sleeping", label: "Sleeping" },
  { id: "spaces", label: "Spaces" },
  { id: "amenities", label: "Amenities" },
  { id: "accessibility", label: "Accessibility" },
  { id: "house-rules", label: "House Rules" },
  { id: "faqs", label: "FAQs" },
] as const;

export function StaySubnav() {
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    setActiveId(id);
  };

  return (
    <nav className="stay-subnav" aria-label="On this page">
      <div className="stay-subnav-inner">
        {SECTIONS.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => handleJump(section.id)}
              className={cn("stay-subnav-link", isActive && "is-active")}
            >
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
