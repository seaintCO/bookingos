import type { Locale } from "@/lib/i18n";

export type ReviewTone = "warm" | "professional" | "concise";

export type ReviewRequestInput = {
  customerFirstName: string;
  businessName: string;
  serviceCompleted: string;
  staffMember?: string;
  tone: ReviewTone;
  language: Locale;
  reviewUrl?: string;
  thankYouDetail?: string;
};

export function normalizeReviewUrl(value?: string) {
  if (!value?.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export function generateReviewRequest(input: ReviewRequestInput) {
  const es = input.language === "es";
  const firstName = input.customerFirstName.trim() || (es ? "cliente" : "there");
  const business = input.businessName.trim() || (es ? "nuestro negocio" : "our business");
  const service = input.serviceCompleted.trim();
  const staff = input.staffMember?.trim();
  const detail = input.thankYouDetail?.trim();
  const link = normalizeReviewUrl(input.reviewUrl) || "[link]";

  const servicePhrase = service
    ? es ? ` con ${service}` : ` with ${service}`
    : "";
  const staffPhrase = staff
    ? es ? ` con ${staff}` : ` with ${staff}`
    : "";
  const thanks = detail
    ? es ? ` Gracias especialmente por ${detail}.` : ` A special thank-you for ${detail}.`
    : "";

  const warm = es
    ? `Hola ${firstName}, gracias por confiar en ${business}${servicePhrase}${staffPhrase}.${thanks} Nos ayudaría mucho conocer tu opinión honesta. Puedes compartirla aquí: ${link}`
    : `Hi ${firstName}, thank you for trusting ${business}${servicePhrase}${staffPhrase}.${thanks} We would really appreciate your honest feedback. You can share it here: ${link}`;
  const professional = es
    ? `Hola ${firstName}. Gracias por elegir ${business}${servicePhrase}. Te invitamos a compartir una reseña honesta sobre tu experiencia: ${link}`
    : `Hi ${firstName}. Thank you for choosing ${business}${servicePhrase}. We invite you to share an honest review of your experience: ${link}`;
  const concise = es
    ? `Hola ${firstName}, gracias por elegir ${business}. Comparte tu opinión honesta aquí: ${link}`
    : `Hi ${firstName}, thanks for choosing ${business}. Share your honest feedback here: ${link}`;
  const sms = input.tone === "professional" ? professional : input.tone === "concise" ? concise : warm;
  const emailSubject = es ? `¿Cómo fue tu experiencia con ${business}?` : `How was your experience with ${business}?`;
  const email = `${emailSubject}\n\n${sms}\n\n${es ? "Gracias por tu tiempo." : "Thank you for your time."}`;

  return {
    sms,
    whatsapp: sms,
    email,
    short: concise,
    link,
    hasValidReviewUrl: link !== "[link]",
  };
}

