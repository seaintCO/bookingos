import type { PlanKey, PlatformLocale } from "@/lib/platform";

export type FinderIndustry =
  | "contractor"
  | "beauty"
  | "restaurant"
  | "professional"
  | "creative";

export type FinderBudget =
  | "starter"
  | "launch"
  | "growth"
  | "custom";

export type FinderNeed =
  | "website"
  | "booking"
  | "operations"
  | "custom";

export type FinderTeam =
  | "solo"
  | "small"
  | "growing"
  | "multi";

export type PackageFinderAnswers = {
  industry: FinderIndustry;
  budget: FinderBudget;
  need: FinderNeed;
  team: FinderTeam;
};

export type PackageRecommendation = {
  plan: PlanKey;
  confidence: "strong" | "guided";
  reason: Record<PlatformLocale, string>;
  signals: Record<PlatformLocale, string[]>;
};

const industryNames: Record<FinderIndustry, Record<PlatformLocale, string>> = {
  contractor: { en: "contracting company", es: "empresa de construcción" },
  beauty: { en: "beauty business", es: "negocio de belleza" },
  restaurant: { en: "restaurant", es: "restaurante" },
  professional: { en: "professional-service company", es: "empresa de servicios profesionales" },
  creative: { en: "creative or portfolio business", es: "negocio creativo o de portafolio" },
};

const needNames: Record<FinderNeed, Record<PlatformLocale, string>> = {
  website: { en: "a professional online presence", es: "una presencia profesional en línea" },
  booking: { en: "online booking and scheduling", es: "reservas y agenda en línea" },
  operations: { en: "booking plus an operating dashboard", es: "reservas más un panel operativo" },
  custom: { en: "custom software, AI, or automation", es: "software, IA o automatización personalizada" },
};

const teamNames: Record<FinderTeam, Record<PlatformLocale, string>> = {
  solo: { en: "one owner or operator", es: "un dueño u operador" },
  small: { en: "a small team", es: "un equipo pequeño" },
  growing: { en: "a growing team", es: "un equipo en crecimiento" },
  multi: { en: "multiple teams or locations", es: "varios equipos o ubicaciones" },
};

const budgetNames: Record<FinderBudget, Record<PlatformLocale, string>> = {
  starter: { en: "a starter budget under $500", es: "un presupuesto inicial menor de $500" },
  launch: { en: "a $500–$1,500 launch budget", es: "un presupuesto de lanzamiento de $500–$1,500" },
  growth: { en: "a $1,500–$5,000 growth budget", es: "un presupuesto de crecimiento de $1,500–$5,000" },
  custom: { en: "a custom investment based on scope", es: "una inversión personalizada según el alcance" },
};

export function recommendPackage(answers: PackageFinderAnswers): PackageRecommendation {
  const enterprise = answers.need === "custom" || answers.team === "multi";
  const booking =
    answers.need === "booking" ||
    answers.need === "operations" ||
    answers.team === "growing";

  const plan: PlanKey = enterprise
    ? "enterprise"
    : booking
      ? "booking-platform"
      : "ready-website";

  const budgetMismatch =
    (plan === "booking-platform" && answers.budget === "starter") ||
    (plan === "enterprise" && (answers.budget === "starter" || answers.budget === "launch"));

  const reason = {
    en:
      plan === "ready-website"
        ? `Your ${industryNames[answers.industry].en} needs a polished online presence without paying for operational tools you do not need yet.`
        : plan === "booking-platform"
          ? `Your ${industryNames[answers.industry].en} needs customers to take action online and your team needs one place to manage the resulting bookings.`
          : `Your ${industryNames[answers.industry].en} needs a scoped system because the workflow extends beyond a standard website and booking setup.`,
    es:
      plan === "ready-website"
        ? `Tu ${industryNames[answers.industry].es} necesita una presencia profesional sin pagar todavía por herramientas operativas que no necesitas.`
        : plan === "booking-platform"
          ? `Tu ${industryNames[answers.industry].es} necesita que los clientes actúen en línea y que tu equipo administre las reservas en un solo lugar.`
          : `Tu ${industryNames[answers.industry].es} necesita un sistema con alcance personalizado porque el flujo va más allá de un sitio y agenda estándar.`,
  };

  return {
    plan,
    confidence: budgetMismatch ? "guided" : "strong",
    reason,
    signals: {
      en: [
        `Primary need: ${needNames[answers.need].en}`,
        `Team structure: ${teamNames[answers.team].en}`,
        `Current investment: ${budgetNames[answers.budget].en}`,
      ],
      es: [
        `Necesidad principal: ${needNames[answers.need].es}`,
        `Estructura del equipo: ${teamNames[answers.team].es}`,
        `Inversión actual: ${budgetNames[answers.budget].es}`,
      ],
    },
  };
}
