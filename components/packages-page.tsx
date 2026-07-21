"use client";
import { Check, Plug, ShieldCheck, UserRound } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";
const plans = {
  en: [
    {
      name: "Booking System",
      price: "$500 setup · $20/month",
      items: [
        "Mobile booking page",
        "Lead questionnaire",
        "Photo collection",
        "Project qualification",
        "Appointment selection",
        "Lead notification",
        "Automatic project record",
        "Basic follow-up draft",
        "English/Spanish customer experience",
      ],
      cta: "Discuss this package",
      sections: [
        [
          "Included immediately",
          "Booking workflow and bilingual customer experience",
        ],
        [
          "Requires onboarding",
          "Brand, services, areas, availability, and project content",
        ],
        [
          "External providers",
          "Email delivery and connected calendar when configured",
        ],
        ["Owner approval", "Final business content and launch"],
        ["Add-ons", "Branding and marketing materials"],
      ],
    },
    {
      name: "Business System",
      price: "$1,500 setup · $79/month",
      credit:
        "Existing Booking System customers receive the $500 setup credit.",
      items: [
        "Everything in Booking System",
        "Complete business website",
        "Team task manager",
        "Employee assignment",
        "Project workspace",
        "Estimate builder",
        "Construction calculators",
        "Follow-up workflows",
        "Google/local-search foundation",
      ],
      cta: "Discuss this package",
      sections: [
        [
          "Included immediately",
          "Website, task, project, estimate, and calculator workspaces",
        ],
        [
          "Requires onboarding",
          "Content, team roles, templates, costs, and service rules",
        ],
        [
          "External providers",
          "Google services, email, and calendar connections",
        ],
        [
          "Owner approval",
          "Pricing, estimates, public content, and external sends",
        ],
        ["Add-ons", "Takeoff, branding, and specialized agents"],
      ],
    },
    {
      name: "Autonomous Office",
      price: "Custom pricing",
      items: [
        "Everything in Business System",
        "Configured AI agents",
        "Email integration",
        "Calendar integration",
        "Advanced task coordination",
        "Agent approvals",
        "Estimator workflows",
        "Takeoff integration",
        "Custom automations",
        "Multiple teams or locations",
        "Phone reception only with a supported telephony provider",
      ],
      cta: "Configure my office",
      sections: [
        [
          "Included immediately",
          "Control center, policies, audit trail, and deterministic sandbox",
        ],
        [
          "Requires onboarding",
          "Agent rules, working hours, tools, teams, and escalation paths",
        ],
        [
          "External providers",
          "Email, calendar, OpenAI, and telephony when required",
        ],
        ["Owner approval", "Consequential actions remain approval-gated"],
        ["Add-ons", "Custom integrations and multi-location workflows"],
      ],
    },
  ],
  es: [
    {
      name: "Sistema de Reservas",
      price: "$500 de instalación · $20/mes",
      items: [
        "Página móvil de reservas",
        "Cuestionario de prospectos",
        "Recopilación de fotos",
        "Calificación del proyecto",
        "Selección de citas",
        "Notificación de prospectos",
        "Registro automático del proyecto",
        "Borrador básico de seguimiento",
        "Experiencia para clientes en inglés/español",
      ],
      cta: "Hablar sobre este paquete",
      sections: [
        ["Incluido inmediatamente", "Flujo de reservas y experiencia bilingüe"],
        [
          "Requiere onboarding",
          "Marca, servicios, zonas, disponibilidad y contenido",
        ],
        [
          "Proveedores externos",
          "Entrega de email y calendario cuando se conecten",
        ],
        ["Aprobación del dueño", "Contenido final y lanzamiento"],
        ["Add-ons", "Branding y materiales de marketing"],
      ],
    },
    {
      name: "Sistema Empresarial",
      price: "$1,500 de instalación · $79/mes",
      credit:
        "Los clientes del Sistema de Reservas reciben el crédito existente de $500.",
      items: [
        "Todo lo incluido en Sistema de Reservas",
        "Sitio web empresarial completo",
        "Gestor de tareas del equipo",
        "Asignación de empleados",
        "Espacio de proyectos",
        "Creador de cotizaciones",
        "Calculadoras de construcción",
        "Flujos de seguimiento",
        "Base de búsqueda local/Google",
      ],
      cta: "Hablar sobre este paquete",
      sections: [
        [
          "Incluido inmediatamente",
          "Sitio, tareas, proyectos, cotizaciones y calculadoras",
        ],
        [
          "Requiere onboarding",
          "Contenido, roles, plantillas, costos y reglas",
        ],
        ["Proveedores externos", "Servicios de Google, email y calendario"],
        ["Aprobación del dueño", "Precios, cotizaciones, contenido y envíos"],
        ["Add-ons", "Takeoff, branding y agentes especializados"],
      ],
    },
    {
      name: "Oficina Autónoma",
      price: "Precio personalizado",
      items: [
        "Todo lo incluido en Sistema Empresarial",
        "Agentes de IA configurados",
        "Integración de email",
        "Integración de calendario",
        "Coordinación avanzada de tareas",
        "Aprobaciones de agentes",
        "Flujos de estimación",
        "Integración de takeoff",
        "Automatizaciones personalizadas",
        "Varios equipos o ubicaciones",
        "Recepción telefónica solo con proveedor compatible",
      ],
      cta: "Configurar mi oficina",
      sections: [
        [
          "Incluido inmediatamente",
          "Centro de control, políticas, auditoría y sandbox determinístico",
        ],
        [
          "Requiere onboarding",
          "Reglas, horarios, herramientas, equipos y escalaciones",
        ],
        [
          "Proveedores externos",
          "Email, calendario, OpenAI y telefonía según necesidad",
        ],
        [
          "Aprobación del dueño",
          "Las acciones importantes requieren aprobación",
        ],
        ["Add-ons", "Integraciones personalizadas y múltiples ubicaciones"],
      ],
    },
  ],
} as const;
export function PackagesPage() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <main className="packages-page">
      <section className="platform-hero section-shell">
        <span className="eyebrow">
          {es ? "Paquetes de Booking OS" : "Booking OS packages"}
        </span>
        <h1>
          {es
            ? "Comienza con reservas. Expande cuando estés listo."
            : "Start with booking. Expand when you are ready."}
        </h1>
        <p>
          {es
            ? "Cada implementación comienza con una consulta para confirmar el alcance, onboarding e integraciones."
            : "Every implementation begins with a consultation to confirm scope, onboarding, and integrations."}
        </p>
      </section>
      <section className="package-consult-grid section-shell">
        {plans[locale].map((plan, index) => (
          <article className={index === 1 ? "featured" : ""} key={plan.name}>
            <span className="demo-label">0{index + 1}</span>
            <h2>{plan.name}</h2>
            <strong>{plan.price}</strong>
            {"credit" in plan && (
              <p className="package-credit">{plan.credit}</p>
            )}
            <ul>
              {plan.items.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
            <div className="package-boundaries">
              {plan.sections.map(([title, body], i) => {
                const Icon =
                  i === 0
                    ? Check
                    : i === 1
                      ? UserRound
                      : i === 2
                        ? Plug
                        : ShieldCheck;
                return (
                  <div key={title}>
                    <Icon />
                    <span>
                      <b>{title}</b>
                      <small>{body}</small>
                    </span>
                  </div>
                );
              })}
            </div>
            <BookingLink ariaLabel={plan.cta}>{plan.cta}</BookingLink>
          </article>
        ))}
      </section>
    </main>
  );
}
