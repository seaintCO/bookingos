import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export type LocalizedText = Record<Locale, string>;
export type ProductAvailability = "available" | "private-access" | "private-preview" | "early-access" | "coming-soon" | "enterprise-pilot";
export type AutnmousStatus = ProductAvailability;
export type AutnmousAppId = "office" | "sites" | "ialma" | "nocturai" | "voynue" | "construction" | "real-estate";
export type ProductPrimaryAction = "open" | "explore" | "early-access" | "demo";

export type AutnmousApp = {
  id: AutnmousAppId;
  name: string;
  eyebrow: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  availability: ProductAvailability;
  internalHref: string;
  externalUrl?: string;
  primaryAction: ProductPrimaryAction;
  accent: string;
  capabilities: Record<Locale, string[]>;
  outcomes: Record<Locale, string[]>;
};

const external = (value: string | undefined) => value?.trim() || undefined;

export const autnmousApps: AutnmousApp[] = [
  {
    id: "office",
    name: "AUTNMOUS Office",
    eyebrow: { en: "CORE OPERATING SYSTEM", es: "SISTEMA OPERATIVO CENTRAL" },
    headline: { en: "One command center for the work behind your business.", es: "Un centro de comando para el trabajo detrás de tu negocio." },
    summary: { en: "Customers, tasks, approvals, schedules, and insight in one connected workspace.", es: "Clientes, tareas, aprobaciones, agenda e información en un espacio conectado." },
    description: { en: "Office turns scattered daily operations into a visible, assignable system. Teams know what is next, owners keep approval control, and ALMA keeps the workflow moving.", es: "Office convierte operaciones dispersas en un sistema visible y asignable. El equipo sabe qué sigue, el dueño mantiene las aprobaciones y ALMA mantiene el flujo en movimiento." },
    availability: "private-access",
    internalHref: "/apps/office",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_OFFICE_URL),
    primaryAction: "demo",
    accent: "#75e8ff",
    capabilities: {
      en: ["Customer and project workspaces", "Team task management", "Calendar and activity timeline", "Owner approval controls", "Operational reporting"],
      es: ["Espacios de clientes y proyectos", "Gestión de tareas del equipo", "Calendario y actividad", "Controles de aprobación", "Reportes operativos"],
    },
    outcomes: {
      en: ["Fewer missed handoffs", "Clear ownership", "One operational record"],
      es: ["Menos entregas perdidas", "Responsabilidad clara", "Un registro operativo"],
    },
  },
  {
    id: "sites",
    name: "SEAINT Booking",
    eyebrow: { en: "CUSTOMER ACQUISITION", es: "CAPTACIÓN DE CLIENTES" },
    headline: { en: "Turn visitors into leads, appointments, and trusted reviews.", es: "Convierte visitantes en prospectos, citas y reseñas reales." },
    summary: { en: "Websites, booking, smart intake, lead capture, customer follow-up, and honest review growth.", es: "Sitios, reservas, formularios inteligentes, prospectos, seguimiento y crecimiento de reseñas honestas." },
    description: { en: "A connected customer-growth system for small businesses—with a professional website, booking, smart intake forms, lead capture, customer follow-up, and review growth.", es: "Un sistema conectado de crecimiento para pequeños negocios con sitio profesional, reservas, formularios inteligentes, captación, seguimiento y crecimiento de reseñas." },
    availability: "available",
    internalHref: "/apps/sites",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_SITES_URL ?? process.env.NEXT_PUBLIC_AUTNMOUS_STUDIO_URL),
    primaryAction: "open",
    accent: "#61f5ba",
    capabilities: {
      en: ["Professional bilingual websites", "Service and staff booking", "Lead capture and smart intake", "Customer records and follow-up", "Honest review-request growth", "Hosting, SSL, and custom domains"],
      es: ["Sitios profesionales bilingües", "Reservas por servicio y personal", "Prospectos y formularios inteligentes", "Clientes y seguimiento", "Solicitudes de reseñas honestas", "Hosting, SSL y dominios propios"],
    },
    outcomes: {
      en: ["Capture more qualified leads", "Turn inquiries into appointments", "Grow trust with real feedback"],
      es: ["Captura prospectos calificados", "Convierte consultas en citas", "Genera confianza con opiniones reales"],
    },
  },
  {
    id: "ialma",
    name: "iALMA",
    eyebrow: { en: "INTELLIGENT WORKSPACE", es: "ESPACIO INTELIGENTE" },
    headline: { en: "Business intelligence that works beside your team.", es: "Inteligencia de negocio que trabaja junto a tu equipo." },
    summary: { en: "Ask questions, prepare work, surface risk, and coordinate decisions with approval boundaries.", es: "Haz preguntas, prepara trabajo, detecta riesgos y coordina decisiones con límites de aprobación." },
    description: { en: "iALMA gives operators a human-readable interface to the ALMA engine. It can analyze context, prepare next actions, and explain what it needs before anything consequential happens.", es: "iALMA ofrece una interfaz clara al motor ALMA. Analiza contexto, prepara próximos pasos y explica lo necesario antes de cualquier acción importante." },
    availability: "private-preview",
    internalHref: "/apps/ialma",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_IALMA_URL),
    primaryAction: "demo",
    accent: "#8e8cff",
    capabilities: {
      en: ["Natural-language workspace", "Context-aware recommendations", "Drafting and analysis", "Approval-aware actions", "English and Spanish"],
      es: ["Espacio en lenguaje natural", "Recomendaciones con contexto", "Redacción y análisis", "Acciones con aprobación", "Inglés y español"],
    },
    outcomes: {
      en: ["Faster decisions", "Less administrative drag", "Explainable assistance"],
      es: ["Decisiones más rápidas", "Menos carga administrativa", "Asistencia explicable"],
    },
  },
  {
    id: "nocturai",
    name: "NOCTURAI",
    eyebrow: { en: "CREATIVE GENERATION STUDIO", es: "ESTUDIO DE GENERACIÓN CREATIVA" },
    headline: { en: "Create at the speed of imagination.", es: "Crea a la velocidad de tu imaginación." },
    summary: { en: "Generate images, videos, visual campaigns, and branded content through one ALMA-powered creative workspace.", es: "Genera imágenes, videos, campañas visuales y contenido de marca desde un espacio creativo impulsado por ALMA." },
    description: { en: "NOCTURAI turns prompts, reference files, and brand direction into organized creative production. Build product imagery, advertisements, social content, video concepts, and campaign-ready asset sets without losing visual consistency.", es: "NOCTURAI convierte instrucciones, referencias y dirección de marca en producción creativa organizada. Crea imágenes de producto, anuncios, contenido social, conceptos de video y colecciones de campaña sin perder consistencia visual." },
    availability: "early-access",
    internalHref: "/apps/nocturai",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_NOCTURAI_URL),
    primaryAction: "early-access",
    accent: "#7fa7ff",
    capabilities: {
      en: ["AI image generation", "Video generation and motion concepts", "Brand and product campaign workflows", "Reference uploads and visual direction", "ALMA Auto with Fast, Pro, and Max modes", "Project history and export readiness"],
      es: ["Generación de imágenes con IA", "Generación de video y conceptos de movimiento", "Flujos de campañas de marca y producto", "Carga de referencias y dirección visual", "ALMA Auto con modos Fast, Pro y Max", "Historial de proyectos y exportación"],
    },
    outcomes: {
      en: ["Create campaign-ready visuals faster", "Keep every asset on brand", "Move from one idea to a complete content system"],
      es: ["Crea visuales de campaña más rápido", "Mantén cada recurso alineado con la marca", "Convierte una idea en un sistema completo de contenido"],
    },
  },
  {
    id: "voynue",
    name: "VOYNUE",
    eyebrow: { en: "VENUE OPERATIONS", es: "OPERACIONES DE ESPACIOS" },
    headline: { en: "A calmer operating system for every event.", es: "Un sistema operativo más claro para cada evento." },
    summary: { en: "Inquiries, tours, proposals, event details, teams, and timelines in one venue workspace.", es: "Consultas, recorridos, propuestas, detalles, equipos y cronogramas en un espacio para venues." },
    description: { en: "VOYNUE connects the sales and execution sides of venue operations so every promise made during booking reaches the people delivering the event.", es: "VOYNUE conecta ventas y ejecución para que cada promesa hecha en la reserva llegue al equipo que entrega el evento." },
    availability: "coming-soon",
    internalHref: "/apps/voynue",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_VOYNUE_URL),
    primaryAction: "early-access",
    accent: "#d6a8ff",
    capabilities: {
      en: ["Inquiry and tour pipeline", "Proposal preparation", "Event timelines", "Team handoffs", "Venue communication"],
      es: ["Flujo de consultas y recorridos", "Preparación de propuestas", "Cronogramas de eventos", "Entregas de equipo", "Comunicación del venue"],
    },
    outcomes: {
      en: ["Protect event details", "Coordinate every team", "Deliver a consistent experience"],
      es: ["Protege cada detalle", "Coordina cada equipo", "Entrega una experiencia constante"],
    },
  },
  {
    id: "construction",
    name: "AUTNMOUS Construction",
    eyebrow: { en: "INDUSTRY SYSTEM", es: "SISTEMA DE INDUSTRIA" },
    headline: { en: "From the first lead to the final walkthrough.", es: "Desde el primer prospecto hasta el recorrido final." },
    summary: { en: "Leads, estimates, tasks, takeoffs, approvals, and field coordination for contractors.", es: "Prospectos, cotizaciones, tareas, takeoffs, aprobaciones y coordinación para contratistas." },
    description: { en: "A connected operating layer for construction companies that need front-office speed and field accountability without another disconnected tool.", es: "Una capa operativa conectada para constructoras que necesitan rapidez administrativa y responsabilidad en campo sin otra herramienta aislada." },
    availability: "enterprise-pilot",
    internalHref: "/industries/construction",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_CONSTRUCTION_URL),
    primaryAction: "demo",
    accent: "#ffb469",
    capabilities: {
      en: ["Lead-to-project conversion", "Estimates and calculators", "Tasks and field ownership", "Takeoff workspace", "Customer approvals"],
      es: ["Conversión de prospecto a proyecto", "Cotizaciones y calculadoras", "Tareas y responsables", "Espacio de takeoff", "Aprobaciones del cliente"],
    },
    outcomes: {
      en: ["Bid with context", "Keep crews aligned", "See project risk sooner"],
      es: ["Cotiza con contexto", "Alinea a las cuadrillas", "Detecta riesgos antes"],
    },
  },
  {
    id: "real-estate",
    name: "AUTNMOUS Real Estate",
    eyebrow: { en: "INDUSTRY SYSTEM", es: "SISTEMA DE INDUSTRIA" },
    headline: { en: "A connected client journey from inquiry to close.", es: "Un recorrido conectado desde la consulta hasta el cierre." },
    summary: { en: "Lead response, appointments, transaction tasks, documents, and follow-up for property teams.", es: "Respuesta, citas, tareas de transacción, documentos y seguimiento para equipos inmobiliarios." },
    description: { en: "An intelligent operating layer for agents and property teams that connects new inquiries to the steps, approvals, and communication required to close.", es: "Una capa operativa inteligente para agentes y equipos que conecta nuevas consultas con los pasos, aprobaciones y comunicación necesarios para cerrar." },
    availability: "enterprise-pilot",
    internalHref: "/industries/real-estate",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_REAL_ESTATE_URL),
    primaryAction: "demo",
    accent: "#77e5d0",
    capabilities: {
      en: ["Inquiry response", "Appointment routing", "Transaction checklists", "Document handoffs", "Client follow-up"],
      es: ["Respuesta a consultas", "Asignación de citas", "Listas de transacción", "Entrega de documentos", "Seguimiento al cliente"],
    },
    outcomes: {
      en: ["Move faster", "Keep every client informed", "Standardize the close"],
      es: ["Avanza más rápido", "Informa a cada cliente", "Estandariza el cierre"],
    },
  },
];

export const appById = (id: AutnmousAppId) => autnmousApps.find((app) => app.id === id)!;

export const autnmousStatusCopy: Record<ProductAvailability, LocalizedText> = {
  available: { en: "Available now", es: "Disponible ahora" },
  "private-access": { en: "Private access", es: "Acceso privado" },
  "private-preview": { en: "Private preview", es: "Vista previa privada" },
  "early-access": { en: "Early access", es: "Acceso anticipado" },
  "coming-soon": { en: "Coming soon", es: "Próximamente" },
  "enterprise-pilot": { en: "Enterprise pilot", es: "Piloto empresarial" },
};

export function appDestination(app: AutnmousApp) {
  return app.externalUrl || app.internalHref;
}

export function appActionLabel(app: AutnmousApp, locale: Locale) {
  if (app.externalUrl) return locale === "es" ? `Visitar ${app.name}` : `Visit ${app.name}`;
  return locale === "es" ? `Explorar ${app.name}` : `Explore ${app.name}`;
}

export function appEngagementDestination(app: AutnmousApp) {
  return app.externalUrl || siteConfig.bookingUrl;
}

export function appEngagementLabel(app: AutnmousApp, locale: Locale) {
  if (app.externalUrl) return locale === "es" ? `Visitar ${app.name}` : `Visit ${app.name}`;
  if (app.primaryAction === "early-access") return locale === "es" ? "Unirme al acceso anticipado" : "Join early access";
  if (app.availability === "private-access" || app.availability === "private-preview") return locale === "es" ? "Solicitar acceso" : "Request access";
  return locale === "es" ? "Agendar una demostración" : "Book a demo";
}

export const almaExternalUrl = external(process.env.NEXT_PUBLIC_AUTNMOUS_ALMA_URL);
export const almaDestination = almaExternalUrl || "/alma";
