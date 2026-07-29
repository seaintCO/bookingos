import { notFound } from "next/navigation";
import { TemplateDetail } from "@/components/platform-marketing";
import { PageShell } from "@/components/site-chrome";
import { templateBySlug } from "@/lib/platform";

export default async function TemplateVariationPage({ params }: { params: Promise<{ category: string; variation: string }> }) {
  const { category, variation } = await params;
  const template = templateBySlug(`${category}-${variation}`);
  if (!template) notFound();
  return <PageShell><TemplateDetail template={template} /></PageShell>;
}
