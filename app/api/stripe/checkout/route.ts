import { NextResponse } from "next/server";
import { z } from "zod";
import { checkoutPrices, stripeClient } from "@/lib/stripe";
import { env } from "@/lib/env";

const input = z.object({
  tier: z.enum(["booking-page", "business-system", "ready-website", "booking-platform"]),
  email: z.string().email(),
  company: z.string().min(2).max(120),
  intakeId: z.string().uuid().optional(),
});

export async function POST(request: Request) {
  try {
    const body = input.parse(await request.json());
    const prices = checkoutPrices[body.tier];
    if (prices.some((price) => !price)) return NextResponse.json({ error: "Checkout is not connected yet." }, { status: 503 });
    const stripe = stripeClient();
    const base = env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: body.email,
      line_items: [{ price: prices[0]!, quantity: 1 }, { price: prices[1]!, quantity: 1 }],
      subscription_data: { metadata: { package: body.tier, company: body.company, intake_id: body.intakeId ?? "" } },
      metadata: { package: body.tier, company: body.company, intake_id: body.intakeId ?? "" },
      success_url: `${base}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/checkout/cancelled`,
      allow_promotion_codes: true,
    }, { idempotencyKey: request.headers.get("idempotency-key") || crypto.randomUUID() });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof z.ZodError ? "Invalid checkout details." : error instanceof Error ? error.message : "Checkout unavailable.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
