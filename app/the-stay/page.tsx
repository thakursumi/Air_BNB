import { HomeClosing } from "@/components/home/home-closing";
import { StayAmenities } from "@/components/stay/stay-amenities";
import { StayBookingCard } from "@/components/stay/stay-booking-card";
import {
  StayAccessibilitySection,
  StayFaqSection,
  StayHouseRulesSection,
  StayOverviewSection,
  StaySleepingSection,
  StaySpacesSection,
  StayTrustStrip,
} from "@/components/stay/stay-details-sections";
import { StayHero } from "@/components/stay/stay-hero";
import { StayPhotoShowcase } from "@/components/stay/stay-photo-showcase";
import { StaySubnav } from "@/components/stay/stay-subnav";
import { BreadcrumbJsonLd } from "@/components/system/breadcrumb-json-ld";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "The Stay",
  "Private ground-floor homestay in Gomti Nagar, Lucknow: 2 bedrooms, up to 8 guests, 2.5 baths, modular kitchen, step-free access and house rules.",
  "/the-stay",
);

export default function StayPage() {
  return (
    <main className="inner-page stay-page-v2">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "The Stay", path: "/the-stay" }]} />
      <StayHero />
      <StayPhotoShowcase />
      <StaySubnav />

      <div className="home-shell stay-layout-grid">
        <div className="stay-main-col">
          <StayOverviewSection />
          <StaySleepingSection />
          <StaySpacesSection />
          <StayAmenities />
          <StayAccessibilitySection />
          <StayHouseRulesSection />
        </div>
        <StayBookingCard />
      </div>

      <StayTrustStrip />
      <StayFaqSection />
      <HomeClosing />
    </main>
  );
}
