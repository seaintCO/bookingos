import { notFound } from "next/navigation";
import { TemplateGallery } from "@/components/platform-marketing";
import { PageShell } from "@/components/site-chrome";
import type { TemplateCategory } from "@/lib/platform";

const categories = new Set(["contractor", "beauty", "restaurant", "professional", "portfolio"]);

export default async function TemplateCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!categories.has(category)) notFound();
  return <PageShell><TemplateGallery initialCategory={category as TemplateCategory} /></PageShell>;
}
