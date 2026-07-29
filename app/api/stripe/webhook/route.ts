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
  const { data: existing } = await admin.from("webhook_events").select("id,processed_at").eq("provider", "stripe").eq("external_id", event.id).maybeSingle();
  if (existing?.processed_at) return NextResponse.json({ received: true, duplicate: true });
  const object = event.data.object as Stripe.Subscription | Stripe.Checkout.Session | Stripe.Invoice;
  const eventWrite = existing
    ? admin.from("webhook_events").update({ event_type: event.type, payload: event as unknown as Record<string, unknown>, error: null }).eq("id", existing.id)
    : admin.from("webhook_events").insert({ provider: "stripe", external_id: event.id, event_type: event.type, payload: event as unknown as Record<string, unknown> });
  const { error: eventError } = await eventWrite;
  if (eventError) return NextResponse.json({ error: "Event could not be recorded." }, { status: 500 });
  try {
    if (event.type === "checkout.session.completed") {
      const session = object as Stripe.Checkout.Session;
      if (session.metadata?.intake_id) {
        const { error } = await admin.from("customer_intakes").update({
          status: "paid",
          stripe_checkout_session_id: session.id,
          updated_at: new Date().toISOString(),
        }).eq("id", session.metadata.intake_id);
        if (error) throw error;
      }
      if(session.metadata?.catalog_product&&session.metadata?.organization_id){
        const { error } = await admin.rpc("provision_catalog_checkout",{p_organization_id:session.metadata.organization_id,p_product_slug:session.metadata.catalog_product,p_session_id:session.id,p_amount_cents:session.amount_total??0});
        if (error) throw error;
      } else {
        const { error } = await admin.rpc("provision_checkout_purchase", { p_customer_email: session.customer_details?.email, p_stripe_customer_id: String(session.customer), p_stripe_subscription_id: String(session.subscription), p_package_slug: session.metadata?.package, p_company_name: session.metadata?.company });
        // New public buyers may not have accepted their account invitation yet. Keep the paid
        // intake for admin provisioning instead of falsely reporting an unverified entitlement.
        if (error && !session.metadata?.intake_id) throw error;
      }
      await admin.from("payments").insert({
        provider: "stripe",
        provider_payment_id: session.payment_intent ? String(session.payment_intent) : session.id,
        event_type: event.type,
        amount_cents: session.amount_total,
        currency: session.currency,
        status: session.payment_status,
        metadata: { checkout_session_id: session.id, intake_id: session.metadata?.intake_id || null },
      });
    } else if (["customer.subscription.updated", "customer.subscription.deleted"].includes(event.type)) {
      const subscription = object as Stripe.Subscription;
      const { error } = await admin.from("subscriptions").update({ status: subscription.status, current_period_end: new Date(subscription.items.data[0]?.current_period_end * 1000).toISOString() }).eq("provider_subscription_id", subscription.id);
      if (error) throw error;
      if(event.type==="customer.subscription.deleted"){const{data:record}=await admin.from("subscriptions").select("organization_id").eq("provider_subscription_id",subscription.id).maybeSingle();if(record?.organization_id)await admin.from("entitlements").update({active:false}).eq("organization_id",record.organization_id).eq("source","stripe");}
    } else if (event.type === "invoice.payment_failed") {
      const invoice = object as Stripe.Invoice;
      await admin.from("subscriptions").update({ status: "past_due" }).eq("provider_customer_id", String(invoice.customer));
      await admin.from("entitlements").update({active:false}).eq("source","stripe").eq("organization_id",(await admin.from("subscriptions").select("organization_id").eq("provider_customer_id",String(invoice.customer)).maybeSingle()).data?.organization_id);
      await admin.from("payments").insert({ provider: "stripe", provider_payment_id: invoice.id, event_type: event.type, amount_cents: invoice.amount_due, currency: invoice.currency, status: "failed" });
    } else if (event.type === "invoice.paid") {
      const invoice = object as Stripe.Invoice;
      await admin.from("payments").insert({ provider: "stripe", provider_payment_id: invoice.id, event_type: event.type, amount_cents: invoice.amount_paid, currency: invoice.currency, status: "paid" });
    }
    await admin.from("webhook_events").update({ processed_at: new Date().toISOString(), error: null }).eq("provider", "stripe").eq("external_id", event.id);
    return NextResponse.json({ received: true });
  } catch {
    await admin.from("webhook_events").update({ error: "Processing failed; inspect server logs and retry the event." }).eq("provider", "stripe").eq("external_id", event.id);
    return NextResponse.json({ error: "Event processing failed." }, { status: 500 });
  }
}
