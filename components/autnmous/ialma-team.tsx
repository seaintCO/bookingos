"use client";

/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check, MessageSquareText, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/locale-provider";

const specialists = [
  {
    id: "growth",
    name: "Maya",
    image: "/ialma-female.webp",
    role: { en: "Client growth specialist", es: "Especialista en crecimiento" },
    summary: {
      en: "Qualifies new inquiries, prepares bilingual follow-up, and coordinates the next available appointment.",
      es: "Califica consultas, prepara seguimiento bilingüe y coordina la próxima cita disponible.",
    },
    capabilities: {
      en: ["Lead qualification", "Bilingual follow-up", "Booking coordination"],
      es: ["Calificación de prospectos", "Seguimiento bilingüe", "Coordinación de citas"],
    },
    signal: { en: "4 leads ready for review", es: "4 prospectos listos para revisar" },
  },
  {
    id: "operations",
    name: "Alex",
    image: "/ialma-male.webp",
    role: { en: "Operations specialist", es: "Especialista en operaciones" },
    summary: {
      en: "Organizes priority work, prepares estimates, and surfaces risks before your team commits.",
      es: "Organiza el trabajo prioritario, prepara cotizaciones y detecta riesgos antes de comprometer al equipo.",
    },
    capabilities: {
      en: ["Task orchestration", "Estimate preparation", "Risk summaries"],
      es: ["Orquestación de tareas", "Preparación de cotizaciones", "Resúmenes de riesgo"],
    },
    signal: { en: "3 decisions need approval", es: "3 decisiones requieren aprobación" },
  },
] as const;

export function IalmaTeam({ compact = false }: { compact?: boolean }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const [activeId, setActiveId] = useState<(typeof specialists)[number]["id"]>("growth");
  const [signalOpen, setSignalOpen] = useState(false);
  const active = specialists.find((specialist) => specialist.id === activeId)!;

  return (
    <div className={`ialma-team ${compact ? "is-compact" : ""}`}>
      <header>
        <span><Sparkles /> iALMA {es ? "ESPECIALISTAS" : "SPECIALISTS"}</span>
        <b><i />{es ? "SISTEMAS ACTIVOS" : "SYSTEMS ONLINE"}</b>
      </header>

      <div className="ialma-team-body">
        <div className="ialma-team-portrait">
          <img
            key={active.image}
            src={active.image}
            alt={`${active.name}, ${active.role[locale]} — iALMA AI interface`}
          />
          <span>AI</span>
          <div><b>{active.name}</b><small>iALMA · {active.role[locale]}</small></div>
        </div>

        <div className="ialma-team-content">
          <div className="ialma-team-switcher" role="tablist" aria-label={es ? "Especialistas iALMA" : "iALMA specialists"}>
            {specialists.map((specialist) => (
              <button
                key={specialist.id}
                type="button"
                role="tab"
                aria-selected={activeId === specialist.id}
                className={activeId === specialist.id ? "active" : ""}
                onClick={() => { setActiveId(specialist.id); setSignalOpen(false); }}
              >
                <img src={specialist.image} alt="" width={42} height={42} />
                <span><b>{specialist.name}</b><small>{specialist.role[locale]}</small></span>
              </button>
            ))}
          </div>

          <span className="ialma-team-label">{es ? "INTELIGENCIA CON CONTEXTO" : "CONTEXT-AWARE INTELLIGENCE"}</span>
          <h3>{active.summary[locale]}</h3>
          <ul>
            {active.capabilities[locale].map((capability) => <li key={capability}><Check />{capability}</li>)}
          </ul>
          <button type="button" className="ialma-team-signal" aria-expanded={signalOpen} onClick={() => setSignalOpen((value) => !value)}>
            <span><MessageSquareText /><b>{active.signal[locale]}</b><small>{es ? "Preparado para revisión humana" : "Prepared for human review"}</small></span>
            <ArrowRight />
          </button>
          {signalOpen && <div className="ialma-signal-detail" role="status"><ShieldCheck /><span><b>{es ? "Vista previa preparada" : "Preview prepared"}</b><small>{es ? "iALMA muestra el contexto y espera aprobación. No se envió ningún mensaje ni se cambió ningún registro." : "iALMA shows the context and waits for approval. No message was sent and no record was changed."}</small></span><button type="button" onClick={() => setSignalOpen(false)}>{es ? "Restablecer" : "Reset"}</button></div>}
          <p><ShieldCheck />{es ? "Interfaces de IA, no empleados humanos. Las acciones importantes requieren aprobación." : "AI interfaces, not human employees. Important actions require approval."}</p>
        </div>
      </div>
    </div>
  );
}
