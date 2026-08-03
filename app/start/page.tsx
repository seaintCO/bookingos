import { StartExperience } from "@/components/platform-marketing";
import { PageShell } from "@/components/site-chrome";
import { createPageMetadata } from "@/lib/app-url";

export const metadata = createPageMetadata({ title: "Start your SEAINT Booking website", description: "Choose a package, industry, design, brand direction, and services in one reliable guided flow.", path: "/start" });

export default async function StartPage({ searchParams }: { searchParams: Promise<{ plan?: string; template?: string }> }) {
  const { plan, template } = await searchParams;
  const initialPlan = plan === "booking-platform" ? "booking-platform" : "ready-website";
  return <PageShell><StartExperience initialPlan={initialPlan} initialTemplate={template} /></PageShell>;
}
