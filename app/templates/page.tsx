import { TemplateGallery } from "@/components/platform-marketing";
import { PageShell } from "@/components/site-chrome";
import { createPageMetadata } from "@/lib/app-url";

export const metadata = createPageMetadata({ title: "Business website templates", description: "Explore professional bilingual website designs for contractors, salons, restaurants, consultants, and service businesses.", path: "/templates" });

export default function TemplatesPage() {
  return <PageShell><TemplateGallery /></PageShell>;
}
