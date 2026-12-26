import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AIRBNB_URL } from "@/lib/site-data";
import { BookingCTA, SectionContainer, SectionHeading, SecondaryButton } from "@/components/system";

export default function NotFound() {
  return (
    <main className="inner-page">
      <SectionContainer spacing="lg" tone="ivory">
        <div className="max-w-2xl py-16">
          <SectionHeading
            as="h1"
            eyebrow="404 · Page not found"
            title={
              <>
                This room isn’t <em>here.</em>
              </>
            }
            description="The page you’re looking for may have moved or no longer exists. Return to the residence or check live dates on Airbnb."
          />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <SecondaryButton asChild>
              <Link href="/">
                Return home <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </SecondaryButton>
            <BookingCTA href={AIRBNB_URL} variant="primary" size="md">
              Check dates on Airbnb
            </BookingCTA>
          </div>
        </div>
      </SectionContainer>
    </main>
  );
}
