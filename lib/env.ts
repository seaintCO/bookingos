import { z } from "zod";

const optionalUrl = z.string().url().optional().or(z.literal(""));
const schema = z.object({
  NEXT_PUBLIC_APP_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_BOOKING_SETUP_PRICE_ID: z.string().optional(),
  STRIPE_BOOKING_MONTHLY_PRICE_ID: z.string().optional(),
  STRIPE_BUSINESS_SETUP_PRICE_ID: z.string().optional(),
  STRIPE_BUSINESS_MONTHLY_PRICE_ID: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  RESEND_FROM_EMAIL: z.string().email().optional().or(z.literal("")),
  SEAINT_NOTIFICATION_EMAIL: z.string().email().optional().or(z.literal("")),
  OPENAI_API_KEY: z.string().optional(),
  EMAIL_OAUTH_ENCRYPTION_KEY: z.string().optional(),
  TELEPHONY_PROVIDER: z.string().optional(),
});

export const env = schema.parse(process.env);
export const isSupabaseConfigured = Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
