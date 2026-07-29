import "server-only";
import Stripe from "stripe";
import { env } from "@/lib/env";

export function stripeClient() {
  if (!env.STRIPE_SECRET_KEY) throw new Error("Stripe is not connected.");
  return new Stripe(env.STRIPE_SECRET_KEY);
}

export const checkoutPrices = {
  "booking-page": [env.STRIPE_BOOKING_SETUP_PRICE_ID, env.STRIPE_BOOKING_MONTHLY_PRICE_ID],
  "business-system": [env.STRIPE_BUSINESS_SETUP_PRICE_ID, env.STRIPE_BUSINESS_MONTHLY_PRICE_ID],
  "ready-website": [env.STRIPE_READY_WEBSITE_SETUP_PRICE_ID, env.STRIPE_READY_WEBSITE_MONTHLY_PRICE_ID],
  "booking-platform": [env.STRIPE_BOOKING_PLATFORM_SETUP_PRICE_ID, env.STRIPE_BOOKING_PLATFORM_MONTHLY_PRICE_ID],
} as const;
