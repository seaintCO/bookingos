"use client";
import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Plug, ShieldCheck, UserRound } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";
import { PackageAddonsSection } from "@/components/ialma-experience";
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
      benefits: [
        "Give every referral and social visitor one clear place to request an estimate.",
        "Collect the job details you normally have to chase down by phone.",
        "See the project before driving out, so you can prepare and qualify it faster.",
        "Separate serious opportunities from incomplete requests before they reach your calendar.",
        "Let qualified customers choose an available time without back-and-forth messages.",
        "Know when a new opportunity arrives so follow-up starts sooner.",
        "Keep the customer, project details, photos, and appointment together automatically.",
        "Start follow-up with a prepared message instead of writing every response from scratch.",
        "Serve English- and Spanish-speaking customers through the same professional flow.",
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
      price: "$2,000 setup · $79/month",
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
      benefits: [
        "Keep the complete lead-capture foundation while adding the tools needed to run the work.",
        "Show services, projects, trust signals, and booking in one established digital presence.",
        "Turn booked work into visible next steps instead of relying on texts and memory.",
        "Give each employee clear ownership of the work assigned to them.",
        "Keep notes, status, assignments, and customer context organized by project.",
        "Build consistent customer estimates from your services and costs.",
        "Calculate common construction quantities without jumping between disconnected tools.",
        "Create repeatable follow-up steps so opportunities do not quietly disappear.",
        "Build the technical foundation that helps nearby customers find and trust your company.",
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
      benefits: [
        "Start with the full Business System and expand it around your real operating process.",
        "Configure specialized assistants around defined jobs, tools, and approval limits.",
        "Connect a supported inbox so approved workflows can prepare and organize responses.",
        "Coordinate availability and appointment activity through a supported calendar connection.",
        "Route next steps across people and projects with fewer manual handoffs.",
        "Keep important external actions under owner or manager approval.",
        "Standardize how project information becomes an estimate for review.",
        "Connect measured scope to estimating when the required takeoff tools are configured.",
        "Design repeatable workflows around the way your company actually operates.",
        "Coordinate separate crews, markets, or branches from one operating layer.",
        "Add call handling only after a compatible phone provider and business rules are connected.",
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
      benefits: [
        "Dale a cada recomendación y visita de redes un lugar claro para solicitar una cotización.",
        "Recibe los detalles que normalmente tienes que perseguir por teléfono.",
        "Mira el proyecto antes de manejar al sitio para prepararte y calificarlo más rápido.",
        "Separa oportunidades serias de solicitudes incompletas antes de llenar tu calendario.",
        "Permite que clientes calificados elijan un horario sin tantos mensajes de ida y vuelta.",
        "Entérate cuando llega una oportunidad para comenzar el seguimiento más rápido.",
        "Mantén cliente, detalles, fotos y cita juntos automáticamente.",
        "Comienza el seguimiento con un mensaje preparado en vez de escribir todo desde cero.",
        "Atiende clientes en inglés y español dentro del mismo flujo profesional.",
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
      price: "$2,000 de instalación · $79/mes",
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
      benefits: [
        "Conserva toda la captación de prospectos y agrega las herramientas para operar el trabajo.",
        "Presenta servicios, proyectos, confianza y reservas en una presencia digital establecida.",
        "Convierte el trabajo reservado en próximos pasos visibles, no mensajes y memoria.",
        "Dale a cada empleado responsabilidad clara sobre el trabajo asignado.",
        "Organiza notas, estado, asignaciones y contexto del cliente por proyecto.",
        "Crea cotizaciones consistentes usando tus servicios y costos.",
        "Calcula cantidades comunes de construcción sin cambiar entre herramientas desconectadas.",
        "Crea pasos repetibles para que las oportunidades no desaparezcan sin seguimiento.",
        "Construye la base técnica para que clientes cercanos encuentren y confíen en tu empresa.",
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
      benefits: [
        "Comienza con el Sistema Empresarial completo y expándelo según tu operación real.",
        "Configura asistentes especializados con funciones, herramientas y límites definidos.",
        "Conecta un buzón compatible para preparar y organizar respuestas aprobadas.",
        "Coordina disponibilidad y citas mediante una conexión de calendario compatible.",
        "Distribuye próximos pasos entre personas y proyectos con menos trabajo manual.",
        "Mantén acciones externas importantes bajo aprobación del dueño o gerente.",
        "Estandariza cómo la información del proyecto se convierte en una cotización revisable.",
        "Conecta el alcance medido con estimación cuando se configuren las herramientas necesarias.",
        "Diseña flujos repetibles alrededor de cómo opera realmente tu empresa.",
        "Coordina diferentes equipos, mercados o sucursales desde una sola plataforma.",
        "Agrega atención de llamadas después de conectar telefonía compatible y definir reglas.",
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

type Plan = (typeof plans)[keyof typeof plans][number];

function PackageCard({ plan, index, es }: { plan: Plan; index: number; es: boolean }) {
  const [feature, setFeature] = useState(0);
  const total = plan.items.length;
  const previous = () => setFeature((current) => (current - 1 + total) % total);
  const next = () => setFeature((current) => (current + 1) % total);

  return (
    <article className={index === 1 ? "featured" : ""}>
      <span className="demo-label">0{index + 1}</span>
      <h2>{plan.name}</h2>
      <strong>{plan.price}</strong>
      {"credit" in plan && <p className="package-credit">{plan.credit}</p>}
      <div className="package-feature-tour" aria-live="polite">
        <div className="package-tour-head">
          <span>{es ? "INCLUIDO EN TU SISTEMA" : "INCLUDED IN YOUR SYSTEM"}</span>
          <b>{feature + 1} / {total}</b>
        </div>
        <div className="package-tour-content">
          <Check aria-hidden="true" />
          <div>
            <h3>{plan.items[feature]}</h3>
            <p>{plan.benefits[feature]}</p>
          </div>
        </div>
        <div className="package-tour-controls">
          <button onClick={previous} aria-label={es ? "Beneficio anterior" : "Previous benefit"}><ChevronLeft /></button>
          <div aria-label={es ? "Elegir beneficio" : "Choose benefit"}>
            {plan.items.map((item, itemIndex) => (
              <button
                key={item}
                className={itemIndex === feature ? "active" : ""}
                onClick={() => setFeature(itemIndex)}
                aria-label={`${itemIndex + 1}: ${item}`}
                aria-pressed={itemIndex === feature}
              />
            ))}
          </div>
          <button onClick={next} aria-label={es ? "Siguiente beneficio" : "Next benefit"}><ChevronRight /></button>
        </div>
      </div>
      <details className="package-details">
        <summary>{es ? "Cómo se implementa" : "How implementation works"}</summary>
        <div className="package-boundaries">
          {plan.sections.map(([title, body], i) => {
            const Icon = i === 0 ? Check : i === 1 ? UserRound : i === 2 ? Plug : ShieldCheck;
            return <div key={title}><Icon /><span><b>{title}</b><small>{body}</small></span></div>;
          })}
        </div>
      </details>
      <BookingLink ariaLabel={plan.cta}>{plan.cta}</BookingLink>
    </article>
  );
}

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
          <PackageCard plan={plan} index={index} es={es} key={plan.name} />
        ))}
      </section>
      <PackageAddonsSection />
    </main>
  );
}
