"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AIRBNB_URL, PROPERTY } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/the-stay", label: "The Stay", matchHash: "" },
  { href: "/the-stay#spaces", label: "Our Spaces", matchHash: "#spaces" },
  { href: "/gallery", label: "Gallery", matchHash: "" },
  { href: "/our-story", label: "Our Story", matchHash: "" },
  { href: "/explore-lucknow", label: "Explore Lucknow", matchHash: "" },
  { href: "/contact", label: "Contact", matchHash: "" },
] as const;

function subscribeHash(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function getHashSnapshot() {
  return typeof window === "undefined" ? "" : window.location.hash;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [clickedHash, setClickedHash] = useState<string | null>(null);
  const pathname = usePathname();
  const windowHash = useSyncExternalStore(subscribeHash, getHashSnapshot, () => "");
  const activeHash = clickedHash ?? windowHash;

  const isHomeHero = pathname === "/";
  const useLightText = isHomeHero && !scrolled && !open;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const isLinkActive = (href: string, matchHash: string) => {
    if (matchHash === "#spaces") {
      return pathname === "/the-stay" && activeHash === "#spaces";
    }
    if (href === "/the-stay") {
      return pathname === "/the-stay" && activeHash !== "#spaces";
    }
    return pathname === href;
  };

  return (
    <header
      className={cn(
        "luxury-header",
        useLightText ? "is-over-hero" : "is-solid",
        scrolled && "is-scrolled",
      )}
    >
      <div className="luxury-header-inner">
        <Link
          href="/"
          className="luxury-brand"
          aria-label={`${PROPERTY.name} — Home`}
          onClick={() => setClickedHash("")}
        >
          <span className="luxury-brand-mark">
            <Image
              src="/images/brand/manishree-logo.png"
              alt=""
              width={100}
              height={100}
              priority
              unoptimized
              className="h-full w-full rounded-full object-cover"
            />
          </span>
          <span className="luxury-brand-text">
            <strong>Manishree</strong>
            <small>Residency · Lucknow</small>
          </span>
        </Link>

        <nav className="luxury-desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href, link.matchHash);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setClickedHash(link.matchHash)}
                className={cn("luxury-nav-link", active && "is-active")}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="luxury-header-actions">
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-booking-cta="header-primary"
            className="luxury-header-cta"
          >
            <span>Book Your Stay</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only"> (opens Airbnb in a new tab)</span>
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="luxury-mobile-trigger"
                aria-label="Open navigation menu"
                aria-expanded={open}
              >
                <Menu size={21} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full max-w-[420px] flex-col gap-0 border-l border-[var(--mr-border)] bg-[var(--mr-ivory)] p-0 text-[var(--mr-espresso)] shadow-[var(--shadow-elevated)]"
            >
              <SheetHeader className="border-b border-[var(--mr-border-subtle)] px-6 py-5 text-left">
                <SheetTitle className="font-serif text-[26px] font-normal leading-none tracking-[-0.02em] text-[var(--mr-espresso)]">
                  Manishree <em className="text-[var(--mr-terracotta)]">Residency</em>
                </SheetTitle>
                <SheetDescription className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.15em] text-[var(--mr-ink-muted)]">
                  Private residence · {PROPERTY.neighborhood}
                </SheetDescription>
              </SheetHeader>

              <nav
                className="flex flex-1 flex-col overflow-y-auto px-6 py-6"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map((link, index) => {
                  const active = isLinkActive(link.href, link.matchHash);
                  return (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setClickedHash(link.matchHash)}
                        className={cn(
                          "group grid grid-cols-[36px_1fr_auto] items-center gap-3 border-b border-[var(--mr-border-subtle)] py-4 font-serif text-[clamp(24px,6.5vw,32px)] font-normal leading-[1.12] transition-colors duration-[var(--duration-base)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mr-focus-ring)]",
                          active
                            ? "text-[var(--mr-terracotta-deep)]"
                            : "text-[var(--mr-espresso)] hover:text-[var(--mr-terracotta-deep)]",
                        )}
                      >
                        <span className="font-sans text-[11px] tracking-[0.14em] text-[var(--mr-terracotta)]">
                          0{index + 1}
                        </span>
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className="text-[var(--mr-ink-muted)] transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--mr-terracotta-deep)]"
                        />
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>

              <div className="border-t border-[var(--mr-border)] bg-[var(--mr-cream)] px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <a
                  href={AIRBNB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-booking-cta="mobile-drawer"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[var(--mr-espresso)] px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--mr-cream)] transition-colors duration-[var(--duration-base)] hover:bg-[var(--mr-terracotta-deep)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mr-focus-ring)]"
                >
                  <span>Book Your Stay on Airbnb</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span className="sr-only"> (opens Airbnb in a new tab)</span>
                </a>
                <p className="m-0 mt-3 text-center font-sans text-[12px] text-[var(--mr-ink-muted)]">
                  Entire ground floor · Up to {PROPERTY.maximumGuests} guests · {PROPERTY.rating.toFixed(2)}★ ({PROPERTY.reviewCount} reviews)
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
