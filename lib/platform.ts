export type PlatformLocale = "en" | "es";
export type PlanKey = "ready-website" | "booking-platform" | "enterprise";
export type TemplateCategory =
  | "contractor"
  | "beauty"
  | "restaurant"
  | "professional"
  | "portfolio";
export type TemplateTone = "bold" | "modern" | "luxury" | "feminine" | "minimal" | "editorial" | "dark" | "colorful" | "upscale" | "corporate" | "clean" | "premium" | "creative" | "simple";

export const platformPlans = {
  "ready-website": {
    key: "ready-website",
    setup: 99,
    monthly: 20,
    name: { en: "Ready Website", es: "Sitio Listo" },
    summary: {
      en: "A professionally prepared service-business website without a complicated editor.",
      es: "Un sitio profesional para tu negocio de servicios, sin un editor complicado.",
    },
    features: {
      en: ["Four-section one-page website", "Professional template and mobile optimization", "Custom branding, services, and portfolio", "Call, text, email, WhatsApp, and booking-request actions", "English and Spanish", "SEAINT subdomain or custom-domain support", "One small correction each billing period", "Hosting, SSL, and maintenance"],
      es: ["Sitio de una página con cuatro secciones", "Plantilla profesional y optimización móvil", "Marca, servicios y portafolio personalizados", "Llamadas, texto, email, WhatsApp y solicitudes de reserva", "Inglés y español", "Subdominio SEAINT o soporte para dominio propio", "Una corrección pequeña por periodo de facturación", "Hosting, SSL y mantenimiento"],
    },
  },
  "booking-platform": {
    key: "booking-platform",
    setup: 999,
    monthly: 99,
    name: { en: "Booking Platform", es: "Plataforma de Reservas" },
    summary: {
      en: "A connected customer-growth platform for booking, qualified leads, follow-up, and review growth.",
      es: "Una plataforma conectada para reservas, prospectos calificados, seguimiento y crecimiento de reseñas.",
    },
    features: {
      en: ["Everything in Ready Website", "Multi-page business website", "Service and staff scheduling", "Industry-specific smart intake forms", "Confirmations, reminders, rescheduling, and cancellation", "Lead dashboard and customer records", "Booking and appointment history", "Review-request generator and QR readiness", "Review-request tracking and polite follow-up", "Reporting and CSV export"],
      es: ["Todo lo incluido en Sitio Listo", "Sitio empresarial de varias páginas", "Agenda por servicio y empleado", "Formularios inteligentes por industria", "Confirmaciones, recordatorios, reprogramación y cancelación", "Panel de prospectos y registros de clientes", "Historial de reservas y citas", "Generador de solicitudes de reseñas y QR", "Seguimiento de solicitudes y recordatorios respetuosos", "Reportes y exportación CSV"],
    },
  },
  enterprise: {
    key: "enterprise",
    setup: null,
    monthly: null,
    name: { en: "Enterprise", es: "Empresarial" },
    summary: {
      en: "Advanced CRM, custom portals, automations, ALMA workflows, and multi-location operations.",
      es: "CRM avanzado, portales personalizados, automatizaciones, flujos de ALMA y operaciones multiubicación.",
    },
    features: {
      en: ["Advanced CRM and customer portals", "Multiple locations and teams", "Advanced automations and ALMA workflows", "NOCTURAI creative-production integration", "Estimates, invoices, and payments", "Custom portals and integrations", "Custom dashboards and reporting", "Dedicated qualification and scope"],
      es: ["CRM avanzado y portales de clientes", "Múltiples ubicaciones y equipos", "Automatizaciones avanzadas y flujos de ALMA", "Integración de producción creativa NOCTURAI", "Cotizaciones, facturas y pagos", "Portales e integraciones personalizadas", "Paneles y reportes personalizados", "Calificación y alcance dedicado"],
    },
  },
} as const;

const categoryNames: Record<TemplateCategory, { en: string; es: string }> = {
  contractor: { en: "Contractor", es: "Contratistas" },
  beauty: { en: "Beauty", es: "Belleza" },
  restaurant: { en: "Restaurant", es: "Restaurantes" },
  professional: { en: "Professional", es: "Profesional" },
  portfolio: { en: "Portfolio", es: "Portafolio" },
};

const templateDefinitions: Array<[TemplateCategory, TemplateTone, string, string, string, string]> = [
  ["contractor", "bold", "Contractor Bold", "Contratista Fuerte", "#101512", "#d9ff4a"],
  ["contractor", "modern", "Contractor Modern", "Contratista Moderno", "#eef3ef", "#169e69"],
  ["contractor", "luxury", "Contractor Luxury", "Contratista Lujo", "#191713", "#c9a66b"],
  ["beauty", "feminine", "Beauty Feminine", "Belleza Femenina", "#f7edee", "#a95273"],
  ["beauty", "minimal", "Beauty Minimal", "Belleza Minimal", "#f7f6f2", "#22211f"],
  ["beauty", "editorial", "Beauty Editorial", "Belleza Editorial", "#1b1719", "#e7b9c8"],
  ["restaurant", "dark", "Restaurant Dark", "Restaurante Oscuro", "#160e0a", "#f47838"],
  ["restaurant", "colorful", "Restaurant Colorful", "Restaurante Colorido", "#fff4dc", "#e53b2c"],
  ["restaurant", "upscale", "Restaurant Upscale", "Restaurante Elegante", "#18201d", "#d5c49b"],
  ["professional", "corporate", "Professional Corporate", "Profesional Corporativo", "#0d203c", "#5bb7ff"],
  ["professional", "clean", "Professional Clean", "Profesional Limpio", "#f5f7f8", "#156f5b"],
  ["professional", "premium", "Professional Premium", "Profesional Premium", "#111722", "#d9bc7c"],
  ["portfolio", "creative", "Portfolio Creative", "Portafolio Creativo", "#ef3f64", "#ffe45a"],
  ["portfolio", "luxury", "Portfolio Luxury", "Portafolio Lujo", "#15120f", "#e5d5bf"],
  ["portfolio", "simple", "Portfolio Simple", "Portafolio Simple", "#f5f4ef", "#252525"],
];

export type TemplateDefinition = {
  slug: string;
  category: TemplateCategory;
  tone: TemplateTone;
  name: { en: string; es: string };
  categoryName: { en: string; es: string };
  background: string;
  accent: string;
  heroImage: string;
  heroPosition: string;
  headline: { en: string; es: string };
  subheadline: { en: string; es: string };
  cta: { en: string; es: string };
  supportsBooking: boolean;
};

const categoryImages: Record<TemplateCategory, string> = {
  contractor: "/templates/contractor-hero.svg",
  beauty: "/templates/beauty-hero.svg",
  restaurant: "/templates/restaurant-hero.svg",
  professional: "/templates/professional-hero.svg",
  portfolio: "/templates/portfolio-hero.svg",
};

const categoryCopy: Record<TemplateCategory, Pick<TemplateDefinition, "headline" | "subheadline" | "cta">> = {
  contractor: {
    headline: { en: "Built right. Presented like it.", es: "Trabajo bien hecho. Presentado a la altura." },
    subheadline: { en: "Show the work, earn trust, and turn the next visit into an estimate.", es: "Muestra tu trabajo, genera confianza y convierte la próxima visita en una cotización." },
    cta: { en: "Request an estimate", es: "Solicitar cotización" },
  },
  beauty: {
    headline: { en: "Your best work deserves a beautiful first impression.", es: "Tu mejor trabajo merece una primera impresión impecable." },
    subheadline: { en: "A polished client experience from discovery to appointment.", es: "Una experiencia pulida desde el descubrimiento hasta la cita." },
    cta: { en: "Book an appointment", es: "Reservar una cita" },
  },
  restaurant: {
    headline: { en: "A table worth remembering starts here.", es: "Una mesa inolvidable comienza aquí." },
    subheadline: { en: "Turn atmosphere, craft, and signature dishes into full reservations.", es: "Convierte ambiente, oficio y platillos únicos en reservaciones." },
    cta: { en: "Reserve a table", es: "Reservar una mesa" },
  },
  professional: {
    headline: { en: "Clarity earns confidence.", es: "La claridad genera confianza." },
    subheadline: { en: "A composed digital presence for serious expertise and human service.", es: "Una presencia digital precisa para experiencia seria y servicio humano." },
    cta: { en: "Schedule a consultation", es: "Agendar una consulta" },
  },
  portfolio: {
    headline: { en: "Make the work impossible to overlook.", es: "Haz que tu trabajo sea imposible de ignorar." },
    subheadline: { en: "An editorial portfolio built around your eye, process, and point of view.", es: "Un portafolio editorial creado alrededor de tu visión, proceso y estilo." },
    cta: { en: "Start a project", es: "Iniciar un proyecto" },
  },
};

const heroPositions: Record<TemplateTone, string> = {
  bold: "68% center",
  modern: "72% center",
  luxury: "64% center",
  feminine: "73% center",
  minimal: "68% center",
  editorial: "76% center",
  dark: "75% center",
  colorful: "68% center",
  upscale: "78% center",
  corporate: "72% center",
  clean: "67% center",
  premium: "78% center",
  creative: "72% center",
  simple: "67% center",
};

export const templateCatalog: TemplateDefinition[] = templateDefinitions.map(
  ([category, tone, en, es, background, accent]) => ({
    slug: `${category}-${tone}`,
    category,
    tone,
    name: { en, es },
    categoryName: categoryNames[category],
    background,
    accent,
    heroImage: categoryImages[category],
    heroPosition: heroPositions[tone],
    ...categoryCopy[category],
    supportsBooking: true,
  }),
);

export function templateBySlug(slug: string) {
  return templateCatalog.find((template) => template.slug === slug);
}

export function sanitizeSubdomain(input: string) {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, 63);
}

export function normalizeHostname(input: string) {
  return input.trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0].split(":")[0].replace(/\.$/, "");
}

export function validateHostname(input: string) {
  const hostname = normalizeHostname(input);
  if (!hostname || hostname.length > 253 || hostname === "localhost") return false;
  if (hostname.includes("..") || !hostname.includes(".")) return false;
  return hostname.split(".").every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label));
}

export function resolveTenantHost(host: string, rootDomain = "seaintbooking.com") {
  const hostname = normalizeHostname(host);
  const root = normalizeHostname(rootDomain);
  if (!hostname || hostname === root || hostname === `www.${root}` || hostname.endsWith(".vercel.app")) {
    return { kind: "platform" as const, hostname };
  }
  if (hostname.endsWith(`.${root}`)) {
    return { kind: "subdomain" as const, hostname, slug: hostname.slice(0, -(root.length + 1)) };
  }
  return validateHostname(hostname)
    ? { kind: "custom-domain" as const, hostname }
    : { kind: "invalid" as const, hostname };
}

export function includedCorrections(plan: PlanKey) {
  if (plan === "ready-website") return 1;
  if (plan === "booking-platform") return 2;
  return 0;
}

export function correctionAllowance(plan: PlanKey, completedThisPeriod: number) {
  const included = includedCorrections(plan);
  return {
    included,
    used: Math.max(0, completedThisPeriod),
    remaining: Math.max(0, included - completedThisPeriod),
    paymentRequired: plan !== "enterprise" && completedThisPeriod >= included,
  };
}

export type BookingStatus = "pending" | "confirmed" | "declined" | "cancelled" | "completed" | "no_show";
const bookingTransitions: Record<BookingStatus, BookingStatus[]> = {
  pending: ["confirmed", "declined", "cancelled"],
  confirmed: ["cancelled", "completed", "no_show"],
  declined: [],
  cancelled: [],
  completed: [],
  no_show: [],
};

export function canTransitionBooking(from: BookingStatus, to: BookingStatus) {
  return bookingTransitions[from].includes(to);
}

export type AvailabilityRule = {
  day: number;
  startMinutes: number;
  endMinutes: number;
};

export function generateAvailability(input: {
  date: Date;
  rules: AvailabilityRule[];
  durationMinutes: number;
  bufferBefore?: number;
  bufferAfter?: number;
  blockedIso?: string[];
  existing?: Array<{ startsAt: string; endsAt: string }>;
}) {
  const { date, rules, durationMinutes, bufferBefore = 0, bufferAfter = 0, blockedIso = [], existing = [] } = input;
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dateKey = dayStart.toISOString().slice(0, 10);
  if (blockedIso.includes(dateKey) || durationMinutes <= 0) return [];
  const slots: string[] = [];
  for (const rule of rules.filter((item) => item.day === dayStart.getDay())) {
    for (let minute = rule.startMinutes; minute + durationMinutes <= rule.endMinutes; minute += Math.max(15, durationMinutes)) {
      const startsAt = new Date(dayStart.getTime() + minute * 60_000);
      const endsAt = new Date(startsAt.getTime() + durationMinutes * 60_000);
      const occupied = existing.some((booking) => {
        const bookingStart = new Date(booking.startsAt).getTime() - bufferBefore * 60_000;
        const bookingEnd = new Date(booking.endsAt).getTime() + bufferAfter * 60_000;
        return startsAt.getTime() < bookingEnd && endsAt.getTime() > bookingStart;
      });
      if (!occupied) slots.push(startsAt.toISOString());
    }
  }
  return slots;
}

export const changeAddons = {
  additionalCorrection: 25,
  newSection: 49,
  newPage: 99,
  templateChange: 99,
  rushCorrection: 49,
} as const;
