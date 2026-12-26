import { BookingBar } from "@/components/booking-bar";
import { CinematicHero } from "@/components/cinematic-hero";
import { PropertyHighlights } from "@/components/property-highlights";
import { HomeAmenities } from "@/components/home/home-amenities";
import { HomeClosing } from "@/components/home/home-closing";
import { HomeExperiences } from "@/components/home/home-experiences";
import { HomeFaq } from "@/components/home/home-faq";
import { HomeGalleryPreview } from "@/components/home/home-gallery-preview";
import { HomeHost } from "@/components/home/home-host";
import { HomeIntro } from "@/components/home/home-intro";
import { HomeLocation } from "@/components/home/home-location";
import { HomeLucknow } from "@/components/home/home-lucknow";
import { HomeReviews } from "@/components/home/home-reviews";
import { HomeSpaces } from "@/components/home/home-spaces";

export function HomePage() {
  return (
    <main>
      <CinematicHero />
      <PropertyHighlights />
      <BookingBar />
      <HomeIntro />
      <HomeSpaces />
      <HomeGalleryPreview />
      <HomeAmenities />
      <HomeExperiences />
      <HomeReviews />
      <HomeHost />
      <HomeLucknow />
      <HomeLocation />
      <HomeFaq />
      <HomeClosing />
    </main>
  );
}
