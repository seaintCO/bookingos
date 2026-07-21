import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/site-chrome";
import { CheckoutIntro } from "@/components/localized-page-content";
export function generateStaticParams(){return [{tier:"booking-page"},{tier:"business-system"}]}
export default async function Checkout({params}:{params:Promise<{tier:string}>}){const {tier}=await params;return <PageShell><section className="section-shell form-shell"><CheckoutIntro/><CheckoutForm tier={tier}/></section></PageShell>}
