import { PageShell } from "@/components/site-chrome";
import { PricingExperience, TemplateGallery } from "@/components/platform-marketing";

export default function WebsitePage() {
  return <PageShell><TemplateGallery /><PricingExperience compact /></PageShell>;
}
