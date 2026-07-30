"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  RotateCcw,
  Sparkles,
  Users,
  WalletCards,
} from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";
import {
  recommendPackage,
  type PackageFinderAnswers,
} from "@/lib/package-recommender";
import { platformPlans, type PlatformLocale } from "@/lib/platform";

type FinderStep = {
  key: keyof PackageFinderAnswers;
  icon: typeof Building2;
  title: Record<PlatformLocale, string>;
  hint: Record<PlatformLocale, string>;
  options: Array<{
    value: string;
    label: Record<PlatformLocale, string>;
    detail: Record<PlatformLocale, string>;
  }>;
};

const steps: FinderStep[] = [
  {
    key: "industry",
    icon: Building2,
    title: { en: "What kind of business are you building for?", es: "¿Para qué tipo de negocio estás construyendo?" },
    hint: { en: "This personalizes the recommendation and website direction.", es: "Esto personaliza la recomendación y la dirección del sitio." },
    options: [
      { value: "contractor", label: { en: "Contractor", es: "Construcción" }, detail: { en: "Construction, remodeling, trades", es: "Construcción, remodelación, oficios" } },
      { value: "beauty", label: { en: "Beauty", es: "Belleza" }, detail: { en: "Salon, barber, spa, wellness", es: "Salón, barbería, spa, bienestar" } },
      { value: "restaurant", label: { en: "Restaurant", es: "Restaurante" }, detail: { en: "Dining, catering, food service", es: "Comedor, catering, servicio de comida" } },
      { value: "professional", label: { en: "Professional services", es: "Servicios profesionales" }, detail: { en: "Consulting, real estate, local services", es: "Consultoría, bienes raíces, servicios locales" } },
      { value: "creative", label: { en: "Creative or portfolio", es: "Creativo o portafolio" }, detail: { en: "Creator, studio, personal brand", es: "Creador, estudio, marca personal" } },
    ],
  },
  {
    key: "budget",
    icon: WalletCards,
    title: { en: "What investment fits your business right now?", es: "¿Qué inversión se ajusta a tu negocio ahora?" },
    hint: { en: "We recommend the smallest system capable of meeting the real need.", es: "Recomendamos el sistema más sencillo que cubra la necesidad real." },
    options: [
      { value: "starter", label: { en: "Under $500", es: "Menos de $500" }, detail: { en: "I need a professional starting point", es: "Necesito un punto de partida profesional" } },
      { value: "launch", label: { en: "$500–$1,500", es: "$500–$1,500" }, detail: { en: "I am ready to launch and capture customers", es: "Estoy listo para lanzar y captar clientes" } },
      { value: "growth", label: { en: "$1,500–$5,000", es: "$1,500–$5,000" }, detail: { en: "I need a stronger operating system", es: "Necesito un sistema operativo más completo" } },
      { value: "custom", label: { en: "Custom investment", es: "Inversión personalizada" }, detail: { en: "The right scope matters more than a fixed price", es: "El alcance correcto importa más que un precio fijo" } },
    ],
  },
  {
    key: "need",
    icon: Sparkles,
    title: { en: "What should the system do for you?", es: "¿Qué debe hacer el sistema por ti?" },
    hint: { en: "Choose the most important outcome—not every feature that sounds useful.", es: "Elige el resultado más importante, no cada función que suena útil." },
    options: [
      { value: "website", label: { en: "Present my business", es: "Presentar mi negocio" }, detail: { en: "Services, work, trust, and contact", es: "Servicios, trabajo, confianza y contacto" } },
      { value: "booking", label: { en: "Book customers online", es: "Agendar clientes en línea" }, detail: { en: "Availability, intake, confirmations", es: "Disponibilidad, formulario, confirmaciones" } },
      { value: "operations", label: { en: "Run bookings and customers", es: "Administrar reservas y clientes" }, detail: { en: "Dashboard, history, staff, analytics", es: "Panel, historial, equipo, analítica" } },
      { value: "custom", label: { en: "Automate a custom workflow", es: "Automatizar un flujo personalizado" }, detail: { en: "AI, integrations, portals, payments", es: "IA, integraciones, portales, pagos" } },
    ],
  },
  {
    key: "team",
    icon: Users,
    title: { en: "Who will use the system?", es: "¿Quién utilizará el sistema?" },
    hint: { en: "Team size helps us avoid recommending too little—or too much.", es: "El tamaño del equipo evita recomendar algo insuficiente o innecesario." },
    options: [
      { value: "solo", label: { en: "Only me", es: "Solo yo" }, detail: { en: "Owner-operated business", es: "Negocio operado por el dueño" } },
      { value: "small", label: { en: "2–5 people", es: "2–5 personas" }, detail: { en: "Small team with shared work", es: "Equipo pequeño con trabajo compartido" } },
      { value: "growing", label: { en: "6–20 people", es: "6–20 personas" }, detail: { en: "Growing team and assignments", es: "Equipo en crecimiento y asignaciones" } },
      { value: "multi", label: { en: "Multiple teams or locations", es: "Varios equipos o ubicaciones" }, detail: { en: "Routing, permissions, custom rules", es: "Distribución, permisos, reglas personalizadas" } },
    ],
  },
];

function priceLabel(plan: keyof typeof platformPlans, locale: PlatformLocale) {
  const es = locale === "es";
  const offer = platformPlans[plan];
  if (offer.setup === null) return es ? "Precio personalizado" : "Custom pricing";
  return `$${offer.setup} ${es ? "instalación" : "setup"} + $${offer.monthly}/${es ? "mes" : "month"}`;
}

export function PackageFinder({ standalone = false }: { standalone?: boolean }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<PackageFinderAnswers>>({});
  const [error, setError] = useState(false);
  const done = step === steps.length;
  const current = steps[step];

  const choose = (value: string) => {
    setAnswers((existing) => ({ ...existing, [current.key]: value }));
    setError(false);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setError(false);
  };

  const next = () => {
    if (!answers[current.key]) {
      setError(true);
      return;
    }
    setStep((value) => value + 1);
  };

  const recommendation = done
    ? recommendPackage(answers as PackageFinderAnswers)
    : null;

  const plan = recommendation ? platformPlans[recommendation.plan] : null;
  const selectedValue = current ? answers[current.key] : undefined;

  return (
    <section
      className={`package-finder ${standalone ? "package-finder-standalone" : ""}`}
      id="package-finder"
      aria-live="polite"
    >
      <header className="package-finder-heading">
        <span className="eyebrow">{es ? "RECOMENDACIÓN EN 60 SEGUNDOS" : "60-SECOND RECOMMENDATION"}</span>
        <h2>{es ? "Encuentra el sistema que realmente necesitas." : "Find the system you actually need."}</h2>
        <p>{es ? "Responde cuatro preguntas. Te mostraremos el paquete más sencillo capaz de cumplir el objetivo." : "Answer four questions. We’ll show the simplest package capable of delivering the outcome."}</p>
      </header>

      <div className="package-finder-console">
        {!done && current && (
          <>
            <div className="finder-progress">
              <span>{es ? "PASO" : "STEP"} {step + 1} / {steps.length}</span>
              <i><b style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></i>
            </div>
            <div className="finder-question">
              <current.icon />
              <div>
                <h3>{current.title[locale]}</h3>
                <p>{current.hint[locale]}</p>
              </div>
            </div>
            <div className="finder-options">
              {current.options.map((option) => (
                <button
                  type="button"
                  className={selectedValue === option.value ? "selected" : ""}
                  onClick={() => choose(option.value)}
                  key={option.value}
                >
                  <span>{selectedValue === option.value ? <Check /> : <i />}</span>
                  <b>{option.label[locale]}</b>
                  <small>{option.detail[locale]}</small>
                </button>
              ))}
            </div>
            {error && <p className="finder-error" role="alert">{es ? "Selecciona una opción para continuar." : "Choose an option to continue."}</p>}
            <div className="finder-actions">
              <button type="button" className="button button-ghost" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}><ArrowLeft />{es ? "Atrás" : "Back"}</button>
              <button type="button" className="button" onClick={next}>{es ? "Continuar" : "Continue"}<ArrowRight /></button>
            </div>
          </>
        )}

        {recommendation && plan && (
          <div className="finder-result">
            <div className="finder-result-main">
              <span className="finder-result-label"><Check />{es ? "MEJOR OPCIÓN PARA TI" : "BEST FIT FOR YOU"}</span>
              <h3>{plan.name[locale]}</h3>
              <strong>{priceLabel(recommendation.plan, locale)}</strong>
              <p>{recommendation.reason[locale]}</p>
              {recommendation.confidence === "guided" && (
                <div className="finder-guidance">
                  <BriefcaseBusiness />
                  <span><b>{es ? "Tu necesidad supera el presupuesto indicado." : "Your stated need is above the selected budget."}</b><small>{es ? "Te mostraremos una forma más sencilla de comenzar durante la consulta." : "We’ll explain the simplest starting path during the consultation."}</small></span>
                </div>
              )}
              <div className="finder-result-actions">
                {recommendation.plan === "enterprise"
                  ? <BookingLink ariaLabel={es ? "Agendar consulta empresarial" : "Book an enterprise consultation"}>{es ? "Agendar consulta" : "Book a consultation"}</BookingLink>
                  : <Link className="button" href={`/start?plan=${recommendation.plan}`}>{es ? "Comenzar con este paquete" : "Start with this package"}<ArrowRight /></Link>}
                <a className="button button-ghost" href="#all-packages">{es ? "Comparar todos" : "Compare all packages"}</a>
              </div>
            </div>
            <aside>
              <span>{es ? "POR QUÉ ENCAJA" : "WHY IT FITS"}</span>
              <ul>{recommendation.signals[locale].map((signal) => <li key={signal}><Check />{signal}</li>)}</ul>
              <span>{es ? "INCLUYE" : "INCLUDES"}</span>
              <ul>{plan.features[locale].slice(0, 4).map((feature) => <li key={feature}><Check />{feature}</li>)}</ul>
              <button type="button" onClick={restart}><RotateCcw />{es ? "Cambiar respuestas" : "Change answers"}</button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
