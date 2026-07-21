import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripeClient } from "@/lib/stripe";
import { env } from "@/lib/env";
import { createSupabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  const raw = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  let event: Stripe.Event;
  try { event = stripeClient().webhooks.constructEvent(raw, signature, env.STRIPE_WEBHOOK_SECRET); }
  catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }
  const admin = createSupabaseAdmin();
  const { data: existing } = await admin.from("webhook_events").select("id").eq("provider", "stripe").eq("external_id", event.id).maybeSingle();
  if (existing) return NextResponse.json({ received: true, duplicate: true });
  const object = event.data.object as Stripe.Subscription | Stripe.Checkout.Session | Stripe.Invoice;
  await admin.from("webhook_events").insert({ provider: "stripe", external_id: event.id, event_type: event.type, payload: event as unknown as Record<string, unknown>, processed_at: new Date().toISOString() });
  if (event.type === "checkout.session.completed") {
    const session = object as Stripe.Checkout.Session;
    if(session.metadata?.catalog_product&&session.metadata?.organization_id){await admin.rpc("provision_catalog_checkout",{p_organization_id:session.metadata.organization_id,p_product_slug:session.metadata.catalog_product,p_session_id:session.id,p_amount_cents:session.amount_total??0});}
    else await admin.rpc("provision_checkout_purchase", { p_customer_email: session.customer_details?.email, p_stripe_customer_id: String(session.customer), p_stripe_subscription_id: String(session.subscription), p_package_slug: session.metadata?.package, p_company_name: session.metadata?.company });
  } else if (["customer.subscription.updated", "customer.subscription.deleted"].includes(event.type)) {
    const subscription = object as Stripe.Subscription;
    await admin.from("subscriptions").update({ status: subscription.status, current_period_end: new Date(subscription.items.data[0]?.current_period_end * 1000).toISOString() }).eq("provider_subscription_id", subscription.id);
    if(event.type==="customer.subscription.deleted"){const{data:record}=await admin.from("subscriptions").select("organization_id").eq("provider_subscription_id",subscription.id).maybeSingle();if(record?.organization_id)await admin.from("entitlements").update({active:false}).eq("organization_id",record.organization_id).eq("source","stripe");}
  } else if (event.type === "invoice.payment_failed") {
    const invoice = object as Stripe.Invoice;
    await admin.from("subscriptions").update({ status: "past_due" }).eq("provider_customer_id", String(invoice.customer));
    await admin.from("entitlements").update({active:false}).eq("source","stripe").eq("organization_id",(await admin.from("subscriptions").select("organization_id").eq("provider_customer_id",String(invoice.customer)).maybeSingle()).data?.organization_id);
  }
  return NextResponse.json({ received: true });
}
