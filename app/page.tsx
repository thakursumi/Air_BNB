import { HomePage } from "@/components/homepage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = {
  ...pageMetadata(
    "Manishree Residency | Private Homestay in Lucknow",
    "Private ground-floor homestay in Patrakar Puram, Gomti Nagar, Lucknow. Two bedrooms, lounge, kitchen and parking for up to 8 guests. Check dates on Airbnb.",
    "/",
  ),
  title: {
    absolute: "Manishree Residency | Private Homestay in Lucknow",
  },
};

export default function Page() {
  return <HomePage />;
}
