import { notFound } from "next/navigation";
import { PageShell } from "@/components/site-chrome";
import { CheckoutForm } from "@/components/checkout-form";
const tiers = ["ready-website", "booking-platform", "booking-page", "business-system"];
export function generateStaticParams(){return tiers.map(tier=>({tier}))}
export default async function Checkout({ params, searchParams }: { params: Promise<{ tier: string }>; searchParams: Promise<{ intakeId?: string }> }) {
  const { tier } = await params;
  const { intakeId } = await searchParams;
  if (!tiers.includes(tier)) notFound();
  return <PageShell><section className="content-section section-shell"><CheckoutForm tier={tier} intakeId={intakeId} /></section></PageShell>;
}
