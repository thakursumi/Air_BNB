import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingProvider } from "@/components/booking/booking-context";
import { MobileBookingBar } from "@/components/booking/mobile-booking-bar";
import { MobileBookingDrawer } from "@/components/booking/mobile-booking-drawer";
import { buildLodgingJsonLd } from "@/lib/trust";
import { SITE_URL } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Manishree Residency | A Premium Luxury Home in Lucknow",
    template: "%s | Manishree Residency",
  },
  description: "A private, thoughtfully furnished residence in Patrakar Puram, Gomti Nagar, Lucknow. Settle in and feel at home.",
  applicationName: "Manishree Residency",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Manishree Residency",
    title: "Manishree Residency | A Premium Luxury Home in Lucknow",
    description: "A private, thoughtfully furnished residence in Patrakar Puram, Gomti Nagar, Lucknow.",
    images: [{ url: "/images/social/og-manishree.jpg", width: 1200, height: 630, alt: "Manishree Residency — a private ground-floor residence in Lucknow" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manishree Residency | A Premium Luxury Home in Lucknow",
    description: "A private residence in Patrakar Puram, Gomti Nagar, Lucknow.",
    images: ["/images/social/og-manishree.jpg"],
  },
  icons: {
    icon: "/images/brand/manishree-logo.png",
    shortcut: "/images/brand/manishree-logo.png",
  },
};

const lodgingSchema = buildLodgingJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/cormorant-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <BookingProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <SiteHeader />
          <div id="main-content" tabIndex={-1}>{children}</div>
          <SiteFooter />
          <MobileBookingBar />
          <MobileBookingDrawer />
        </BookingProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(lodgingSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
