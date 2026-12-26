"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Bath,
  BedDouble,
  Car,
  Check,
  Clock,
  MinusCircle,
  ShieldCheck,
  Snowflake,
  Sofa,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getAmenitySummaryStats } from "@/lib/trust";
import { STAY_AMENITY_GROUPS, type StayAmenityItem } from "@/lib/site-data";

const AMENITY_STATS = getAmenitySummaryStats();

const FEATURED_AMENITIES = [
  { icon: BedDouble, label: "2 private bedrooms", note: "1 double bed + 1 cot each" },
  { icon: Bath, label: "2.5 bathrooms", note: "Step-free shower in Bath 1" },
  { icon: Wifi, label: "Wi-Fi & Ethernet", note: "Dedicated workspace included" },
  { icon: UtensilsCrossed, label: "Full modular kitchen", note: "Veg cooking only; no meals" },
  { icon: Car, label: "Free parking + EV charger", note: "1 car on premises + e-bike" },
  { icon: Snowflake, label: "AC, fans & heating", note: "Plus 24/7 power backup" },
  { icon: Sofa, label: "Washer & free dryer", note: "In-unit laundry essentials" },
  { icon: Accessibility, label: "Step-free ground floor", note: "11 Airbnb-reviewed features" },
  { icon: ShieldCheck, label: "Smoke alarm & fire safety", note: "No CO alarm listed" },
] as const;

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getMobileSnapshot() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
}

function StatusIcon({ status }: { status: StayAmenityItem["status"] }) {
  if (status === "unavailable") {
    return (
      <MinusCircle
        size={15}
        strokeWidth={1.6}
        aria-hidden="true"
        className="shrink-0 text-[var(--mr-error)] mt-0.5"
      />
    );
  }
  if (status === "upon-request") {
    return (
      <Clock
        size={15}
        strokeWidth={1.6}
        aria-hidden="true"
        className="shrink-0 text-[var(--mr-warning)] mt-0.5"
      />
    );
  }
  return (
    <Check
      size={15}
      strokeWidth={1.7}
      aria-hidden="true"
      className="shrink-0 text-[var(--mr-terracotta-deep)] mt-0.5"
    />
  );
}

function AmenityListContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="stay-amenities-modal-body">
      <div className="stay-amenities-legend" aria-label="Status key">
        <span><Check size={13} strokeWidth={1.8} aria-hidden="true" className="text-[var(--mr-terracotta-deep)]" /> Available ({AMENITY_STATS.availableCount})</span>
        <span><Clock size={13} strokeWidth={1.7} aria-hidden="true" className="text-[var(--mr-warning)]" /> Upon request / chargeable ({AMENITY_STATS.uponRequestCount})</span>
        <span><MinusCircle size={13} strokeWidth={1.7} aria-hidden="true" className="text-[var(--mr-error)]" /> Not available ({AMENITY_STATS.unavailableCount})</span>
      </div>

      {STAY_AMENITY_GROUPS.map((group) => (
        <section key={group.id} className="stay-amenity-group">
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li
                key={item.label}
                className={
                  item.status === "unavailable"
                    ? "is-unavailable"
                    : item.status === "upon-request"
                      ? "is-request"
                      : ""
                }
              >
                <StatusIcon status={item.status} />
                <div>
                  <span className={item.status === "unavailable" ? "line-through decoration-[rgba(140,45,35,0.45)]" : ""}>
                    {item.label}
                  </span>
                  {item.detail && <small>{item.detail}</small>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="stay-amenities-footer-cta">
        <p>
          Need to confirm a specific appliance, extra bed setup or mobility clearance before travelling?
        </p>
        <Link href="/contact" onClick={onNavigate} className="home-text-link">
          <span>Ask the host directly</span>
          <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function StayAmenities() {
  const [open, setOpen] = useState(false);
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, () => false);

  const triggerButton = (
    <button type="button" className="stay-amenities-open-btn">
      View All Amenities & Policies ({AMENITY_STATS.groupCount} Categories)
    </button>
  );

  return (
    <section id="amenities" className="stay-section" aria-labelledby="stay-amenities-title">
      <p className="home-eyebrow">What this home offers</p>
      <h2 id="stay-amenities-title" className="stay-section-heading">
        Comfort, clearly <em>documented.</em>
      </h2>
      <p className="stay-section-lead">
        Summarized from the official Airbnb listing (checked 25 December 2026), distinguishing included facilities, optional chargeable services and unavailable items.
      </p>

      <div className="stay-featured-amenities">
        {FEATURED_AMENITIES.map(({ icon: Icon, label, note }) => (
          <div key={label} className="stay-featured-amenity-item">
            <span className="stay-featured-amenity-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.35} />
            </span>
            <div>
              <strong>{label}</strong>
              <span>{note}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7">
        {isMobile ? (
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>{triggerButton}</SheetTrigger>
            <SheetContent
              side="bottom"
              className="flex h-[90svh] flex-col gap-0 rounded-none border-t border-[var(--mr-border)] bg-[var(--mr-cream)] p-0 text-[var(--mr-espresso)]"
            >
              <SheetHeader className="border-b border-[var(--mr-border)] px-5 py-4 text-left">
                <SheetTitle className="font-serif text-[26px] font-normal leading-tight">
                  All residence amenities
                </SheetTitle>
                <SheetDescription className="font-sans text-[12px] text-[var(--mr-ink-muted)]">
                  {AMENITY_STATS.totalItems} documented items across {AMENITY_STATS.groupCount} groups (summarized from {AMENITY_STATS.airbnbListedTotal} listed on Airbnb, verified {AMENITY_STATS.verifiedLabel}).
                </SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <AmenityListContent onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        ) : (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{triggerButton}</DialogTrigger>
            <DialogContent className="flex max-h-[82vh] max-w-[740px] flex-col gap-0 rounded-none border border-[var(--mr-border)] bg-[var(--mr-cream)] p-0 text-[var(--mr-espresso)] shadow-[var(--shadow-elevated)]">
              <DialogHeader className="border-b border-[var(--mr-border)] px-7 py-5 text-left">
                <DialogTitle className="font-serif text-[32px] font-normal leading-tight">
                  All residence amenities
                </DialogTitle>
                <DialogDescription className="font-sans text-[13px] text-[var(--mr-ink-muted)]">
                  {AMENITY_STATS.totalItems} documented items across {AMENITY_STATS.groupCount} groups (summarized from {AMENITY_STATS.airbnbListedTotal} listed on Airbnb, verified {AMENITY_STATS.verifiedLabel}).
                </DialogDescription>
              </DialogHeader>
              <div className="flex-1 overflow-y-auto px-7 py-6">
                <AmenityListContent onNavigate={() => setOpen(false)} />
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </section>
  );
}
