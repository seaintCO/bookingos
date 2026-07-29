import { StartExperience } from "@/components/platform-marketing";
import { PageShell } from "@/components/site-chrome";

export default async function StartPage({ searchParams }: { searchParams: Promise<{ plan?: string; template?: string }> }) {
  const { plan, template } = await searchParams;
  const initialPlan = plan === "booking-platform" ? "booking-platform" : "ready-website";
  return <PageShell><StartExperience initialPlan={initialPlan} initialTemplate={template} /></PageShell>;
}
