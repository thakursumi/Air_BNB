"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Bath,
  BedDouble,
  Car,
  Check,
  ShieldCheck,
  Sofa,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { AMENITY_CATEGORIES } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const CATEGORY_ICON = {
  "bedroom-sleeping": BedDouble,
  "kitchen-dining": UtensilsCrossed,
  "living-entertainment": Sofa,
  "internet-workspace": Wifi,
  "parking-access": Car,
  "bathroom-essentials": Bath,
  accessibility: Accessibility,
  safety: ShieldCheck,
} as const;

export function HomeAmenities() {
  const [activeId, setActiveId] = useState<string>(AMENITY_CATEGORIES[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active =
    AMENITY_CATEGORIES.find((cat) => cat.id === activeId) ?? AMENITY_CATEGORIES[0];
  const ActiveIcon = CATEGORY_ICON[active.id as keyof typeof CATEGORY_ICON] ?? Check;

  const focusTabByIndex = (nextIndex: number) => {
    const count = AMENITY_CATEGORIES.length;
    const idx = ((nextIndex % count) + count) % count;
    const nextCategory = AMENITY_CATEGORIES[idx];
    setActiveId(nextCategory.id);
    tabRefs.current[idx]?.focus();
  };

  return (
    <section
      className="home-amenities"
      id="comfort"
      aria-labelledby="amenities-title"
    >
      <div className="home-shell">
        <ScrollReveal className="home-section-head">
          <div>
            <p className="home-eyebrow">Considered comforts</p>
            <h2 id="amenities-title" className="home-heading">
              Thoughtful essentials,
              <br />
              <em>grouped for clarity.</em>
            </h2>
          </div>
          <p className="home-head-aside">
            Organized from the 71 amenities verified on the official Airbnb listing (checked 25 December 2026). Confirm critical requirements directly with your host.
          </p>
        </ScrollReveal>

        <div
          className="amenity-tabs"
          role="tablist"
          aria-label="Amenity categories"
        >
          {AMENITY_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICON[category.id as keyof typeof CATEGORY_ICON] ?? Check;
            const selected = category.id === active.id;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`amenity-tab-${category.id}`}
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={`amenity-panel-${category.id}`}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    focusTabByIndex(index + 1);
                  } else if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    focusTabByIndex(index - 1);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    focusTabByIndex(0);
                  } else if (event.key === "End") {
                    event.preventDefault();
                    focusTabByIndex(AMENITY_CATEGORIES.length - 1);
                  }
                }}
                className={cn("amenity-tab", selected && "is-active")}
              >
                <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className="amenity-panel"
          role="tabpanel"
          id={`amenity-panel-${active.id}`}
          aria-labelledby={`amenity-tab-${active.id}`}
        >
          <div className="amenity-panel-head">
            <span className="amenity-panel-icon" aria-hidden="true">
              <ActiveIcon size={22} strokeWidth={1.35} />
            </span>
            <div>
              <h3>{active.label}</h3>
              <p>{active.summary}</p>
            </div>
          </div>

          <ul className="amenity-checklist">
            {active.items.map((item) => (
              <li key={item}>
                <Check size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {active.note && (
            <p className="amenity-panel-note">{active.note}</p>
          )}
        </div>

        <div className="home-amenities-footer">
          <Link href="/the-stay#amenities" className="home-text-link">
            <span>View Full Amenities & House Notes</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <span className="home-amenities-count">
            {AMENITY_CATEGORIES.length} categories · summarized from Airbnb (verified 25 December 2026)
          </span>
        </div>
      </div>
    </section>
  );
}
