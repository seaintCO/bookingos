import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/server";
import { env } from "@/lib/env";

export async function GET() {
  const auth = await requireUser();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data: profile } = await auth.supabase.from("profiles").select("role").eq("id", auth.user.id).single();
  if (!profile || !["staff", "administrator"].includes(profile.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return NextResponse.json({
    configured: {
      secretKey: Boolean(env.STRIPE_SECRET_KEY),
      webhookSecret: Boolean(env.STRIPE_WEBHOOK_SECRET),
      readyWebsiteSetup: Boolean(env.STRIPE_READY_WEBSITE_SETUP_PRICE_ID),
      readyWebsiteMonthly: Boolean(env.STRIPE_READY_WEBSITE_MONTHLY_PRICE_ID),
      bookingPlatformSetup: Boolean(env.STRIPE_BOOKING_PLATFORM_SETUP_PRICE_ID),
      bookingPlatformMonthly: Boolean(env.STRIPE_BOOKING_PLATFORM_MONTHLY_PRICE_ID),
    },
  });
}
