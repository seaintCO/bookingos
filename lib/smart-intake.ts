import type { Locale } from "@/lib/i18n";

export type IntakeQuestionType =
  | "text"
  | "textarea"
  | "select"
  | "multiselect"
  | "date"
  | "time"
  | "phone"
  | "email"
  | "budget-range"
  | "file-upload"
  | "address"
  | "checkbox";

export type IntakeQuestion = {
  id: string;
  type: IntakeQuestionType;
  label: Record<Locale, string>;
  options?: Record<Locale, string[]>;
  required?: boolean;
};

export type IndustryIntakeTemplate = {
  id: string;
  label: Record<Locale, string>;
  customerLabel: Record<Locale, string>;
  questions: IntakeQuestion[];
};

export const industryIntakeTemplates: Record<string, IndustryIntakeTemplate> = {
  salon: {
    id: "salon",
    label: { en: "Salon & barber", es: "Salón y barbería" },
    customerLabel: { en: "Maria Santos", es: "María Santos" },
    questions: [
      { id: "service", type: "select", label: { en: "Desired service", es: "Servicio deseado" }, options: { en: ["Cut & style", "Color", "Braids"], es: ["Corte y peinado", "Color", "Trenzas"] }, required: true },
      { id: "stylist", type: "select", label: { en: "Preferred stylist", es: "Estilista preferido" }, options: { en: ["First available", "Maya", "Alex"], es: ["Primero disponible", "Maya", "Alex"] } },
      { id: "hair-type", type: "text", label: { en: "Hair type", es: "Tipo de cabello" } },
      { id: "inspiration", type: "file-upload", label: { en: "Inspiration photo", es: "Foto de inspiración" } },
      { id: "date", type: "date", label: { en: "Desired date", es: "Fecha deseada" }, required: true },
    ],
  },
  construction: {
    id: "construction",
    label: { en: "Construction", es: "Construcción" },
    customerLabel: { en: "Daniel Rivera", es: "Daniel Rivera" },
    questions: [
      { id: "project", type: "select", label: { en: "Project type", es: "Tipo de proyecto" }, options: { en: ["Kitchen remodel", "Bathroom", "Addition"], es: ["Remodelación de cocina", "Baño", "Ampliación"] }, required: true },
      { id: "address", type: "address", label: { en: "Property address", es: "Dirección de la propiedad" }, required: true },
      { id: "budget", type: "budget-range", label: { en: "Approximate budget", es: "Presupuesto aproximado" }, options: { en: ["Under $10k", "$10k–$25k", "$25k–$75k", "$75k+"], es: ["Menos de $10k", "$10k–$25k", "$25k–$75k", "$75k+"] } },
      { id: "timeline", type: "select", label: { en: "Preferred timeline", es: "Plazo preferido" }, options: { en: ["As soon as possible", "1–3 months", "3–6 months"], es: ["Lo antes posible", "1–3 meses", "3–6 meses"] } },
      { id: "photos", type: "file-upload", label: { en: "Project photos", es: "Fotos del proyecto" } },
    ],
  },
  realtor: {
    id: "realtor",
    label: { en: "Real estate", es: "Bienes raíces" },
    customerLabel: { en: "Elena Torres", es: "Elena Torres" },
    questions: [
      { id: "intent", type: "select", label: { en: "Buying or selling", es: "Comprar o vender" }, options: { en: ["Buying", "Selling", "Both"], es: ["Comprar", "Vender", "Ambos"] }, required: true },
      { id: "area", type: "multiselect", label: { en: "Desired area", es: "Zona deseada" }, options: { en: ["Nashville", "Murfreesboro", "Franklin"], es: ["Nashville", "Murfreesboro", "Franklin"] } },
      { id: "price", type: "budget-range", label: { en: "Price range", es: "Rango de precio" }, options: { en: ["Under $350k", "$350k–$600k", "$600k+"], es: ["Menos de $350k", "$350k–$600k", "$600k+"] } },
      { id: "financing", type: "checkbox", label: { en: "Financing pre-approved", es: "Financiamiento preaprobado" } },
      { id: "time", type: "time", label: { en: "Preferred appointment time", es: "Horario preferido" } },
    ],
  },
  cleaning: {
    id: "cleaning",
    label: { en: "Cleaning", es: "Limpieza" },
    customerLabel: { en: "Chris Walker", es: "Chris Walker" },
    questions: [
      { id: "property", type: "select", label: { en: "Property type", es: "Tipo de propiedad" }, options: { en: ["House", "Apartment", "Office"], es: ["Casa", "Apartamento", "Oficina"] }, required: true },
      { id: "size", type: "text", label: { en: "Square footage", es: "Pies cuadrados" } },
      { id: "rooms", type: "text", label: { en: "Number of rooms", es: "Número de habitaciones" } },
      { id: "frequency", type: "select", label: { en: "Frequency", es: "Frecuencia" }, options: { en: ["One time", "Weekly", "Every two weeks"], es: ["Una vez", "Semanal", "Cada dos semanas"] } },
      { id: "date", type: "date", label: { en: "Desired date", es: "Fecha deseada" } },
    ],
  },
  venue: {
    id: "venue",
    label: { en: "Venue & restaurant", es: "Venue y restaurante" },
    customerLabel: { en: "Jordan Lee", es: "Jordan Lee" },
    questions: [
      { id: "event", type: "select", label: { en: "Event type", es: "Tipo de evento" }, options: { en: ["Dinner", "Wedding", "Corporate event"], es: ["Cena", "Boda", "Evento empresarial"] }, required: true },
      { id: "party", type: "text", label: { en: "Party size", es: "Número de invitados" }, required: true },
      { id: "date", type: "date", label: { en: "Desired date", es: "Fecha deseada" } },
      { id: "requests", type: "textarea", label: { en: "Special requests", es: "Solicitudes especiales" } },
      { id: "budget", type: "budget-range", label: { en: "Estimated budget", es: "Presupuesto estimado" }, options: { en: ["Under $2k", "$2k–$5k", "$5k+"], es: ["Menos de $2k", "$2k–$5k", "$5k+"] } },
    ],
  },
};

export const intakeIndustries = Object.values(industryIntakeTemplates);

