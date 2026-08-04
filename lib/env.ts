import { z } from "zod";

const optionalUrl = z.string().url().optional().or(z.literal(""));
const schema = z.object({
  NEXT_PUBLIC_APP_URL: optionalUrl,
  NEXT_PUBLIC_ROOT_DOMAIN: z.string().optional(),
  NEXT_PUBLIC_BOOKING_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_OFFICE_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_SITES_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_ALMA_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_IALMA_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_NOCTURAI_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_VOYNUE_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_CONSTRUCTION_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_REAL_ESTATE_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_AGENTIC_WORK_URL: optionalUrl,
  NEXT_PUBLIC_AUTNMOUS_AI_ASSISTANT_WORKSHOP_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_BOOKING_SETUP_PRICE_ID: z.string().optional(),
  STRIPE_BOOKING_MONTHLY_PRICE_ID: z.string().optional(),
  STRIPE_BUSINESS_SETUP_PRICE_ID: z.string().optional(),
  STRIPE_BUSINESS_MONTHLY_PRICE_ID: z.string().optional(),
  STRIPE_READY_WEBSITE_SETUP_PRICE_ID: z.string().optional(),
  STRIPE_READY_WEBSITE_MONTHLY_PRICE_ID: z.string().optional(),
  STRIPE_BOOKING_PLATFORM_SETUP_PRICE_ID: z.string().optional(),
  STRIPE_BOOKING_PLATFORM_MONTHLY_PRICE_ID: z.string().optional(),
  VERCEL_API_TOKEN: z.string().optional(),
  VERCEL_PROJECT_ID: z.string().optional(),
  VERCEL_TEAM_ID: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  RESEND_FROM_EMAIL: z.string().email().optional().or(z.literal("")),
  SEAINT_NOTIFICATION_EMAIL: z.string().email().optional().or(z.literal("")),
  OPENAI_API_KEY: z.string().optional(),
  EMAIL_OAUTH_ENCRYPTION_KEY: z.string().optional(),
  TELEPHONY_PROVIDER: z.string().optional(),
});

export const env = schema.parse(process.env);
export const isSupabaseConfigured = Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
