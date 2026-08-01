import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export type LocalizedText = Record<Locale, string>;
export type AutnmousStatus = "available" | "private-access" | "private-preview" | "early-access" | "coming-soon" | "enterprise-pilot";
export type AutnmousAppId = "office" | "sites" | "ialma" | "nocturai" | "voynue" | "construction" | "real-estate";

export type AutnmousApp = {
  id: AutnmousAppId;
  name: string;
  eyebrow: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  status: AutnmousStatus;
  href: string;
  externalUrl?: string;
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
    status: "private-access",
    href: "/apps/office",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_OFFICE_URL),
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
    name: "AUTNMOUS Sites & Booking",
    eyebrow: { en: "CUSTOMER ACQUISITION", es: "CAPTACIÓN DE CLIENTES" },
    headline: { en: "A finished website that is built to convert.", es: "Un sitio terminado, creado para convertir." },
    summary: { en: "Bilingual websites, booking requests, lead capture, estimates, and customer communication.", es: "Sitios bilingües, solicitudes, captación, cotizaciones y comunicación con clientes." },
    description: { en: "Choose a proven design, add your company, and launch a professional customer journey without learning web design or managing code.", es: "Elige un diseño probado, agrega tu empresa y lanza un recorrido profesional sin aprender diseño ni administrar código." },
    status: "available",
    href: "/apps/sites",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_SITES_URL ?? process.env.NEXT_PUBLIC_AUTNMOUS_STUDIO_URL),
    accent: "#61f5ba",
    capabilities: {
      en: ["Finished four-section websites", "Bilingual booking requests", "Call, text, email, and WhatsApp", "Reusable industry templates", "Hosting, SSL, and support"],
      es: ["Sitios terminados de cuatro secciones", "Reservas bilingües", "Llamadas, texto, email y WhatsApp", "Diseños por industria", "Hosting, SSL y soporte"],
    },
    outcomes: {
      en: ["Look established", "Capture every inquiry", "Launch without technical work"],
      es: ["Proyecta confianza", "Captura cada consulta", "Lanza sin trabajo técnico"],
    },
  },
  {
    id: "ialma",
    name: "iALMA",
    eyebrow: { en: "INTELLIGENT WORKSPACE", es: "ESPACIO INTELIGENTE" },
    headline: { en: "Business intelligence that works beside your team.", es: "Inteligencia de negocio que trabaja junto a tu equipo." },
    summary: { en: "Ask questions, prepare work, surface risk, and coordinate decisions with approval boundaries.", es: "Haz preguntas, prepara trabajo, detecta riesgos y coordina decisiones con límites de aprobación." },
    description: { en: "iALMA gives operators a human-readable interface to the ALMA engine. It can analyze context, prepare next actions, and explain what it needs before anything consequential happens.", es: "iALMA ofrece una interfaz clara al motor ALMA. Analiza contexto, prepara próximos pasos y explica lo necesario antes de cualquier acción importante." },
    status: "private-preview",
    href: "/apps/ialma",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_IALMA_URL),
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
    eyebrow: { en: "LEAD RESPONSE INTELLIGENCE", es: "INTELIGENCIA DE RESPUESTA" },
    headline: { en: "Your response layer after hours and between calls.", es: "Tu capa de respuesta después del horario y entre llamadas." },
    summary: { en: "Captures, qualifies, routes, and prepares follow-up while your team stays in control.", es: "Captura, califica, dirige y prepara seguimiento mientras tu equipo mantiene el control." },
    description: { en: "NOCTURAI is designed for the quiet hours when valuable inquiries are normally lost. It records intent, gathers missing details, and prepares a response or handoff.", es: "NOCTURAI está diseñado para las horas en que normalmente se pierden consultas valiosas. Registra intención, reúne detalles y prepara una respuesta o entrega." },
    status: "early-access",
    href: "/apps/nocturai",
    accent: "#7fa7ff",
    capabilities: {
      en: ["After-hours lead intake", "Qualification workflows", "Response drafting", "Team routing", "Escalation boundaries"],
      es: ["Recepción fuera de horario", "Flujos de calificación", "Borradores de respuesta", "Envío al equipo", "Límites de escalamiento"],
    },
    outcomes: {
      en: ["Respond sooner", "Protect lead context", "Wake up to organized work"],
      es: ["Responde antes", "Conserva el contexto", "Empieza el día organizado"],
    },
  },
  {
    id: "voynue",
    name: "VOYNUE",
    eyebrow: { en: "VENUE OPERATIONS", es: "OPERACIONES DE ESPACIOS" },
    headline: { en: "A calmer operating system for every event.", es: "Un sistema operativo más claro para cada evento." },
    summary: { en: "Inquiries, tours, proposals, event details, teams, and timelines in one venue workspace.", es: "Consultas, recorridos, propuestas, detalles, equipos y cronogramas en un espacio para venues." },
    description: { en: "VOYNUE connects the sales and execution sides of venue operations so every promise made during booking reaches the people delivering the event.", es: "VOYNUE conecta ventas y ejecución para que cada promesa hecha en la reserva llegue al equipo que entrega el evento." },
    status: "coming-soon",
    href: "/apps/voynue",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_VOYNUE_URL),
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
    status: "enterprise-pilot",
    href: "/industries/construction",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_CONSTRUCTION_URL),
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
    status: "enterprise-pilot",
    href: "/industries/real-estate",
    externalUrl: external(process.env.NEXT_PUBLIC_AUTNMOUS_REAL_ESTATE_URL),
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

export const autnmousStatusCopy: Record<AutnmousStatus, LocalizedText> = {
  available: { en: "Available", es: "Disponible" },
  "private-access": { en: "Private access", es: "Acceso privado" },
  "private-preview": { en: "Private preview", es: "Vista previa privada" },
  "early-access": { en: "Early access", es: "Acceso anticipado" },
  "coming-soon": { en: "Coming soon", es: "Próximamente" },
  "enterprise-pilot": { en: "Enterprise pilot", es: "Piloto empresarial" },
};

export function appDestination(app: AutnmousApp) {
  return app.externalUrl || siteConfig.bookingUrl;
}

export function appActionLabel(app: AutnmousApp, locale: Locale) {
  if (app.externalUrl) return locale === "es" ? "Abrir producto" : "Open product";
  if (app.status === "available") return locale === "es" ? "Explorar producto" : "Explore product";
  if (app.status === "coming-soon") return locale === "es" ? "Unirme a la lista" : "Join the list";
  return locale === "es" ? "Solicitar acceso" : "Request access";
}

