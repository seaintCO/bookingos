import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/site-chrome";
export default function CheckoutSuccess() { return <PageShell><section className="platform-success section-shell"><CheckCircle2 /><span className="eyebrow">PAYMENT RECEIVED</span><h1>Your private draft is next.</h1><p>SEAINT will review the order and prepare the selected direction before anything is published.</p><Link className="button" href="/onboarding">Continue onboarding</Link></section></PageShell>; }
