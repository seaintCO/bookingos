import { PricingExperience } from "@/components/platform-marketing";
import { PageShell } from "@/components/site-chrome";
import { createPageMetadata } from "@/lib/app-url";

export const metadata = createPageMetadata({ title: "SEAINT Booking pricing", description: "Compare the $99 Ready Website, $999 Booking Platform, and custom Enterprise systems for growing local businesses.", path: "/pricing" });

export default function PricingPage() {
  return <PageShell><PricingExperience /></PageShell>;
}
