"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  Mail,
  MessageSquareText,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";

type Mode = {
  id: string;
  name: string;
  role: string;
  prompt: string;
  steps: string[];
  Icon: typeof PhoneCall;
};

function useIalmaCopy() {
  const { locale } = useLocale();
  const es = locale === "es";
  const modes: Mode[] = es
    ? [
        {
          id: "reception",
          name: "Recepción",
          role: "Contesta, entiende y prepara la siguiente acción.",
          prompt: "Necesito una cotización para remodelar mi cocina.",
          steps: ["Solicitud recibida", "Intención identificada", "Prospecto calificado", "Cita preparada"],
          Icon: PhoneCall,
        },
        {
          id: "inbox",
          name: "Bandeja",
          role: "Organiza mensajes y prepara respuestas bilingües.",
          prompt: "¿Trabajan en Murfreesboro y cuándo podrían visitarnos?",
          steps: ["Mensaje entendido", "Datos verificados", "Respuesta redactada", "Esperando aprobación"],
          Icon: Mail,
        },
        {
          id: "followup",
          name: "Seguimiento",
          role: "Mantiene oportunidades activas sin perder el control.",
          prompt: "El prospecto no respondió después de recibir la cotización.",
          steps: ["Estado detectado", "Próximo paso elegido", "Mensaje preparado", "Esperando aprobación"],
          Icon: MessageSquareText,
        },
        {
          id: "schedule",
          name: "Agenda",
          role: "Coordina disponibilidad y reduce mensajes de ida y vuelta.",
          prompt: "El cliente necesita mover su visita al viernes.",
          steps: ["Solicitud detectada", "Disponibilidad revisada", "Horario propuesto", "Confirmación preparada"],
          Icon: CalendarCheck,
        },
      ]
    : [
        {
          id: "reception",
          name: "Reception",
          role: "Answers, understands, and prepares the next action.",
          prompt: "I need an estimate for a kitchen remodel.",
          steps: ["Request received", "Intent identified", "Lead qualified", "Appointment prepared"],
          Icon: PhoneCall,
        },
        {
          id: "inbox",
          name: "Inbox",
          role: "Organizes messages and drafts bilingual replies.",
          prompt: "Do you work in Murfreesboro, and when could you visit?",
          steps: ["Message understood", "Details verified", "Reply drafted", "Awaiting approval"],
          Icon: Mail,
        },
        {
          id: "followup",
          name: "Follow-up",
          role: "Keeps opportunities moving without giving up control.",
          prompt: "The lead stopped responding after receiving the estimate.",
          steps: ["Status detected", "Next step selected", "Message prepared", "Awaiting approval"],
          Icon: MessageSquareText,
        },
        {
          id: "schedule",
          name: "Scheduling",
          role: "Coordinates availability and reduces back-and-forth.",
          prompt: "The customer needs to move the appointment to Friday.",
          steps: ["Request detected", "Availability checked", "Time proposed", "Confirmation prepared"],
          Icon: CalendarCheck,
        },
      ];
  return { es, modes };
}

export function IalmaConsole({ compact = false }: { compact?: boolean }) {
  const { es, modes } = useIalmaCopy();
  const [selected, setSelected] = useState(0);
  const [running, setRunning] = useState(false);
  const mode = modes[selected];
  const reset = () => setRunning(false);
  const choose = (index: number) => {
    setSelected(index);
    setRunning(false);
  };
  return (
    <div className={`ialma-console ${compact ? "compact" : ""}`}>
      <header>
        <div className="ialma-identity">
          <span className="ialma-orb"><i /><i /></span>
          <div><b>iALMA</b><small>{es ? "CAPA DE INTELIGENCIA" : "INTELLIGENCE LAYER"}</small></div>
        </div>
        <span className="ialma-status"><i />{es ? "DEMO ACTIVA" : "DEMO ACTIVE"}</span>
      </header>
      <div className="ialma-console-grid">
        <nav aria-label={es ? "Funciones de iALMA" : "iALMA functions"}>
          {modes.map(({ name, Icon }, index) => (
            <button className={selected === index ? "active" : ""} onClick={() => choose(index)} key={name}>
              <Icon />{name}
            </button>
          ))}
        </nav>
        <section>
          <span className="tech-label">{es ? "ESCENARIO DE MUESTRA" : "SAMPLE SCENARIO"}</span>
          <h3>{mode.name}</h3>
          <p>{mode.role}</p>
          <blockquote>{mode.prompt}</blockquote>
          <div className="ialma-run">
            {mode.steps.map((step, index) => (
              <span className={running ? "complete" : index === 0 ? "ready" : ""} key={step}>
                {running ? <Check /> : <i>{index + 1}</i>}{step}
              </span>
            ))}
          </div>
          <div className="ialma-controls">
            <button className="launch-primary" onClick={() => setRunning(true)} disabled={running}>
              <Sparkles />{running ? (es ? "Flujo preparado" : "Workflow prepared") : (es ? "Ejecutar demostración" : "Run demonstration")}
            </button>
            {running && <button className="launch-secondary" onClick={reset}><RotateCcw />{es ? "Reiniciar" : "Reset"}</button>}
          </div>
          <small className="ialma-disclosure">
            <ShieldCheck />
            {es
              ? "Demostración ficticia. No se envían llamadas, emails, mensajes ni cambios de calendario."
              : "Fictional demonstration. No calls, emails, messages, or calendar changes are sent."}
          </small>
        </section>
      </div>
    </div>
  );
}

export function IalmaHomeSection() {
  const { es } = useIalmaCopy();
  return (
    <section className="ialma-home">
      <div className="section-shell ialma-home-grid">
        <div className="ialma-home-copy">
          <span className="eyebrow">{es ? "ADD-ON DE BOOKING OS" : "BOOKING OS ADD-ON"}</span>
          <h2>{es ? "Tu sistema puede responder, dar seguimiento y coordinar." : "Your system can answer, follow up, and coordinate."}</h2>
          <p>
            {es
              ? "iALMA agrega una recepcionista digital, respuestas de email, seguimiento y coordinación de agenda configurados según las reglas de tu empresa."
              : "iALMA adds digital reception, email replies, follow-up, and scheduling coordination configured around your company’s rules."}
          </p>
          <div className="ialma-home-actions">
            <Link className="button" href="/ialma">{es ? "Conocer iALMA" : "Explore iALMA"}<ArrowRight /></Link>
            <BookingLink ariaLabel={es ? "Consultar sobre iALMA" : "Ask about iALMA"}>
              {es ? "Consultar add-on" : "Discuss the add-on"}
            </BookingLink>
          </div>
          <small>{es ? "Disponible como implementación personalizada. Integraciones externas se cotizan según el proveedor." : "Available as a custom implementation. External integrations are scoped by provider."}</small>
        </div>
        <IalmaConsole compact />
      </div>
    </section>
  );
}

const systems = {
  en: [
    ["Customer portals", "One secure place for requests, files, approvals, and project updates."],
    ["Custom operations", "Workflows built around your teams, locations, services, and rules."],
    ["Connected estimating", "Move qualified project information into estimates and approval steps."],
    ["System integrations", "Connect supported calendars, inboxes, phone providers, and business tools."],
  ],
  es: [
    ["Portales de clientes", "Un lugar seguro para solicitudes, archivos, aprobaciones y avances."],
    ["Operaciones personalizadas", "Flujos creados según equipos, ubicaciones, servicios y reglas."],
    ["Cotizaciones conectadas", "Convierte información calificada en cotizaciones y aprobaciones."],
    ["Integraciones de sistemas", "Conecta calendarios, buzones, telefonía y herramientas compatibles."],
  ],
};

export function IalmaPage() {
  const { es } = useIalmaCopy();
  const items = systems[es ? "es" : "en"];
  return (
    <div className="ialma-page">
      <section className="platform-hero section-shell ialma-hero">
        <div>
          <span className="eyebrow">iALMA · {es ? "POR SEAINT INTELLIGENCE" : "BY SEAINT INTELLIGENCE"}</span>
          <h1>{es ? "Una oficina inteligente que trabaja junto a tu equipo." : "An intelligent office that works beside your team."}</h1>
          <p>
            {es
              ? "Agrega recepción, respuestas, seguimiento y coordinación a Booking OS sin reemplazar a tu equipo ni perder el control."
              : "Add reception, replies, follow-up, and coordination to Booking OS without replacing your team or giving up control."}
          </p>
          <div className="page-actions">
            <BookingLink ariaLabel={es ? "Diseñar mi iALMA" : "Design my iALMA"}>{es ? "Diseñar mi iALMA" : "Design my iALMA"}</BookingLink>
            <a className="button button-ghost" href="#demo">{es ? "Probar demostración" : "Try the demonstration"}<ArrowRight /></a>
          </div>
        </div>
        <div className="ialma-hero-mark" aria-hidden="true"><span className="ialma-orb"><i /><i /></span><b>iALMA</b><small>AI OPERATING LAYER</small></div>
      </section>
      <section className="section-shell ialma-demo-section" id="demo">
        <div className="section-heading">
          <span className="eyebrow">{es ? "EXPERIENCIA INTERACTIVA" : "INTERACTIVE EXPERIENCE"}</span>
          <h2>{es ? "Mira cómo trabaja antes de conectarla." : "See how it works before connecting it."}</h2>
          <p>{es ? "Explora cuatro funciones usando datos ficticios y acciones seguras." : "Explore four functions using fictional data and safe actions."}</p>
        </div>
        <IalmaConsole />
      </section>
      <section className="ialma-systems">
        <div className="section-shell">
          <div className="ialma-systems-heading">
            <span className="eyebrow">{es ? "SISTEMAS PERSONALIZADOS" : "CUSTOM SYSTEMS"}</span>
            <h2>{es ? "Cuando tu operación necesita más que una plantilla." : "When your operation needs more than a template."}</h2>
            <p>{es ? "SEAINT puede extender Booking OS con software, automatización e integraciones creadas alrededor de tu proceso real." : "SEAINT can extend Booking OS with software, automation, and integrations built around your real process."}</p>
          </div>
          <div className="ialma-system-grid">
            {items.map(([title, body], index) => (
              <article key={title}><span>0{index + 1}</span><Workflow /><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
          <div className="ialma-consult">
            <div><Bot /><span><b>{es ? "Precio personalizado" : "Custom pricing"}</b><small>{es ? "Después de mapear alcance, proveedores y aprobaciones." : "After mapping scope, providers, and approval requirements."}</small></span></div>
            <BookingLink ariaLabel={es ? "Agendar consulta de sistemas" : "Book a systems consultation"}>{es ? "Agendar consulta" : "Book a consultation"}</BookingLink>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PackageAddonsSection() {
  const { es } = useIalmaCopy();
  return (
    <section className="package-addons section-shell">
      <div className="section-heading">
        <span className="eyebrow">{es ? "EXPANDE CUANDO ESTÉS LISTO" : "EXPAND WHEN YOU ARE READY"}</span>
        <h2>{es ? "Agrega inteligencia sin cambiar de plataforma." : "Add intelligence without changing platforms."}</h2>
      </div>
      <div className="package-addon-grid">
        <article>
          <span className="demo-label">ADD-ON 01</span><Bot />
          <h3>iALMA</h3>
          <p>{es ? "Recepción digital, respuestas, seguimiento y coordinación configurados según tus reglas." : "Digital reception, replies, follow-up, and coordination configured around your rules."}</p>
          <Link href="/ialma">{es ? "Explorar iALMA" : "Explore iALMA"}<ArrowRight /></Link>
        </article>
        <article>
          <span className="demo-label">ADD-ON 02</span><Workflow />
          <h3>{es ? "Sistemas de IA personalizados" : "Custom AI systems"}</h3>
          <p>{es ? "Portales, automatizaciones e integraciones para procesos, equipos o ubicaciones más complejos." : "Portals, automations, and integrations for more complex processes, teams, or locations."}</p>
          <BookingLink showArrow={false} ariaLabel={es ? "Consultar sistemas personalizados" : "Discuss custom systems"}>{es ? "Consultar sistema" : "Discuss a system"}</BookingLink>
        </article>
      </div>
    </section>
  );
}
