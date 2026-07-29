import Link from "next/link";
import { PageShell } from "@/components/site-chrome";
export default function CheckoutCancelled() { return <PageShell><section className="platform-success section-shell"><span className="eyebrow">CHECKOUT CANCELLED</span><h1>No charge was made.</h1><p>Your selections were not published. Return to pricing whenever you are ready.</p><Link className="button" href="/pricing">Return to pricing</Link></section></PageShell>; }
