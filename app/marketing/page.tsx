import { PageShell } from "@/components/site-chrome";
import { MarketingContent } from "@/components/localized-page-content";
import { marketingProducts } from "@/lib/site-data";
export default function Marketing(){return <PageShell><MarketingContent products={marketingProducts}/></PageShell>}
