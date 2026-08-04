import { siteConfig } from "@/lib/site-config";

export type EventLocale = "en" | "es";
export type EventId = "agentic-work" | "build-ai-assistant";

type LocalizedText = Record<EventLocale, string>;

export type AutnmousEvent = {
  id: EventId;
  dateISO: string;
  date: LocalizedText;
  format: LocalizedText;
  title: LocalizedText;
  eyebrow: LocalizedText;
  description: LocalizedText;
  price: number;
  priceLabel: LocalizedText;
  capacity: number;
  audience: LocalizedText;
  takeaways: Record<EventLocale, string[]>;
  cta: LocalizedText;
  registrationUrl: string;
};

const registrationUrl = (specificUrl: string | undefined) => specificUrl?.trim() || siteConfig.bookingUrl;

export const autnmousEvents: AutnmousEvent[] = [
  {
    id: "agentic-work",
    dateISO: "2026-08-15",
    date: { en: "Saturday, August 15, 2026", es: "Sábado, 15 de agosto de 2026" },
    format: { en: "Live on Zoom · Time announced to registered guests", es: "En vivo por Zoom · Hora anunciada a los registrados" },
    title: { en: "Agentic Work: Make AI Move Work Forward", es: "Trabajo agéntico: haz que la IA avance el trabajo" },
    eyebrow: { en: "FREE LIVE SESSION", es: "SESIÓN EN VIVO GRATIS" },
    description: {
      en: "See what changes when AI stops being a chat box and becomes part of a real workflow. Learn how to give an agent context, goals, tools, and approval points so useful work keeps moving.",
      es: "Descubre qué cambia cuando la IA deja de ser una caja de chat y se integra a un flujo real. Aprende a darle contexto, objetivos, herramientas y puntos de aprobación para avanzar trabajo útil.",
    },
    price: 0,
    priceLabel: { en: "Free", es: "Gratis" },
    capacity: 20,
    audience: { en: "Best for founders, operators, and curious teams ready to work differently.", es: "Ideal para fundadores, operadores y equipos curiosos listos para trabajar diferente." },
    takeaways: {
      en: ["The difference between AI chat and agentic work", "A practical anatomy of a reliable AI workflow", "How to keep human approval at the right moments", "Live examples you can adapt to your own work"],
      es: ["La diferencia entre chat con IA y trabajo agéntico", "La anatomía práctica de un flujo de IA confiable", "Cómo mantener la aprobación humana en los momentos correctos", "Ejemplos en vivo que puedes adaptar a tu trabajo"],
    },
    cta: { en: "Reserve my free seat", es: "Reservar mi lugar gratis" },
    registrationUrl: registrationUrl(process.env.NEXT_PUBLIC_AUTNMOUS_AGENTIC_WORK_URL),
  },
  {
    id: "build-ai-assistant",
    dateISO: "2026-08-22",
    date: { en: "Saturday, August 22, 2026", es: "Sábado, 22 de agosto de 2026" },
    format: { en: "Live guided workshop · Access details after registration", es: "Taller guiado en vivo · Detalles después del registro" },
    title: { en: "Build Your Own AI Assistant", es: "Construye tu propio asistente de IA" },
    eyebrow: { en: "HANDS-ON WORKSHOP", es: "TALLER PRÁCTICO" },
    description: {
      en: "Bring the work you repeat every week. Leave with an AI assistant shaped around your role, voice, files, decisions, and workflows—and a clearer command of ChatGPT as a serious work system.",
      es: "Trae el trabajo que repites cada semana. Sal con un asistente de IA diseñado alrededor de tu rol, voz, archivos, decisiones y flujos—y un dominio más completo de ChatGPT como sistema de trabajo.",
    },
    price: 500,
    priceLabel: { en: "$500", es: "$500" },
    capacity: 20,
    audience: { en: "Best for people ready to build, test, and leave with a working personal system.", es: "Ideal para quienes quieren construir, probar y salir con un sistema personal funcional." },
    takeaways: {
      en: ["Your assistant's role, voice, guardrails, and source material", "A stronger way to use ChatGPT Projects, files, and instructions", "Reusable prompts and workflows for the work you actually do", "A testing and improvement plan you can keep using"],
      es: ["El rol, la voz, los límites y las fuentes de tu asistente", "Una forma más potente de usar Proyectos, archivos e instrucciones en ChatGPT", "Prompts y flujos reutilizables para el trabajo que realmente haces", "Un plan de prueba y mejora que podrás seguir usando"],
    },
    cta: { en: "Claim my workshop seat", es: "Apartar mi lugar en el taller" },
    registrationUrl: registrationUrl(process.env.NEXT_PUBLIC_AUTNMOUS_AI_ASSISTANT_WORKSHOP_URL),
  },
];

export function getAutnmousEvent(id: EventId) {
  return autnmousEvents.find((event) => event.id === id)!;
}
