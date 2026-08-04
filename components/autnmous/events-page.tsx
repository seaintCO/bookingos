"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, MonitorPlay, Sparkles, UsersRound } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { PremiumCTA } from "@/components/ui/premium-cta";
import { autnmousEvents, getAutnmousEvent, type EventId } from "@/lib/autnmous-events";

export function EventsPage() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [goal, setGoal] = useState<EventId>("agentic-work");
  const selected = getAutnmousEvent(goal);

  return (
    <div className="events-page">
      <section className="events-hero autnmous-section">
        <div className="events-hero-copy">
          <span className="autnmous-kicker">AUTNMOUS · {es ? "TALLERES Y EVENTOS" : "WORKSHOPS + EVENTS"}</span>
          <h1>{es ? "Aprende el sistema. Construye la ventaja." : "Learn the system. Build the advantage."}</h1>
          <p>{es ? "Dos experiencias en vivo para convertir la IA en una forma más inteligente de trabajar. Grupos pequeños, ejemplos reales y espacio para preguntas de verdad." : "Two live experiences for turning AI into a better way to work. Small rooms, real examples, and enough space for actual questions."}</p>
          <div className="events-hero-facts">
            <span><CalendarDays />{es ? "15 + 22 de agosto" : "August 15 + 22"}</span>
            <span><UsersRound />{es ? "20 personas máximo por sesión" : "20 people maximum per session"}</span>
          </div>
        </div>
        <div className="events-fit-card">
          <span>{es ? "¿POR DÓNDE EMPIEZAS?" : "WHERE SHOULD YOU START?"}</span>
          <h2>{es ? "Elige el resultado que quieres." : "Choose the outcome you want."}</h2>
          <div role="group" aria-label={es ? "Seleccionar objetivo" : "Choose a goal"}>
            <button type="button" className={goal === "agentic-work" ? "active" : ""} onClick={() => setGoal("agentic-work")}>{es ? "Entender el trabajo agéntico" : "Understand agentic work"}</button>
            <button type="button" className={goal === "build-ai-assistant" ? "active" : ""} onClick={() => setGoal("build-ai-assistant")}>{es ? "Construir mi asistente" : "Build my assistant"}</button>
          </div>
          <article>
            <small>{es ? "TU MEJOR OPCIÓN" : "YOUR BEST FIT"}</small>
            <strong>{selected.title[locale]}</strong>
            <span>{selected.date[locale]} · {selected.priceLabel[locale]}</span>
            <PremiumCTA href={selected.registrationUrl} className="events-fit-cta" ariaLabel={selected.cta[locale]}>{selected.cta[locale]}</PremiumCTA>
          </article>
        </div>
      </section>

      <section className="events-lineup autnmous-section">
        <div className="autnmous-section-heading">
          <span>01 · {es ? "PRÓXIMAMENTE" : "COMING SOON"}</span>
          <h2>{es ? "Dos sábados. Dos maneras de avanzar." : "Two Saturdays. Two ways forward."}</h2>
          <p>{es ? "Empieza con la sesión gratuita o entra directo al taller práctico. Cada experiencia está limitada a 20 personas para mantenerla útil, humana y participativa." : "Start with the free session or go straight into the hands-on build. Each experience is limited to 20 people so it stays useful, human, and participatory."}</p>
        </div>
        <div className="events-grid">
          {autnmousEvents.map((event, index) => (
            <article id={event.id} className={`event-card event-${event.id}`} key={event.id}>
              <header>
                <div><span>{event.eyebrow[locale]}</span><small>{es ? "PRÓXIMAMENTE" : "COMING SOON"}</small></div>
                <strong>{event.priceLabel[locale]}</strong>
              </header>
              <div className="event-date"><b>{event.date[locale]}</b><span>{event.format[locale]}</span></div>
              <h3>{event.title[locale]}</h3>
              <p>{event.description[locale]}</p>
              <div className="event-capacity"><UsersRound /><span><b>{event.capacity}</b>{es ? " personas máximo" : " people maximum"}</span></div>
              <div className="event-learn">
                <span>{index === 0 ? (es ? "LO QUE ENTENDERÁS" : "WHAT YOU WILL UNDERSTAND") : (es ? "LO QUE CONSTRUIRÁS" : "WHAT YOU WILL BUILD")}</span>
                <ul>{event.takeaways[locale].map((item) => <li key={item}><Check />{item}</li>)}</ul>
              </div>
              <p className="event-audience">{event.audience[locale]}</p>
              <PremiumCTA href={event.registrationUrl} className="event-register-cta" ariaLabel={event.cta[locale]}>{event.cta[locale]}</PremiumCTA>
              <small className="event-close-note">{es ? "El registro cierra al alcanzar 20 participantes." : "Registration closes when the 20-person capacity is reached."}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="events-sequence autnmous-section">
        <div><span>01</span><MonitorPlay /><strong>{es ? "Mira cómo funciona" : "See how it works"}</strong><p>{es ? "El 15 de agosto convierte la idea de agentes en flujos concretos que puedes reconocer y evaluar." : "August 15 turns the idea of agents into concrete workflows you can recognize and evaluate."}</p></div>
        <ArrowRight />
        <div><span>02</span><Sparkles /><strong>{es ? "Construye el tuyo" : "Build your own"}</strong><p>{es ? "El 22 de agosto aplicas el método a tu trabajo y construyes un asistente con propósito, contexto y límites claros." : "August 22 applies the method to your work so you build an assistant with purpose, context, and clear guardrails."}</p></div>
      </section>

      <section className="events-final autnmous-section">
        <span>02 · {es ? "20 LUGARES POR EXPERIENCIA" : "20 SEATS PER EXPERIENCE"}</span>
        <h2>{es ? "No necesitas más contenido. Necesitas una forma mejor de trabajar." : "You do not need more AI content. You need a better way to work."}</h2>
        <p>{es ? "Elige la experiencia que coincide con tu siguiente paso. No se requiere experiencia técnica para la sesión gratuita; para el taller, solo trae un proceso real que quieras mejorar." : "Choose the experience that matches your next step. No technical background is required for the free session; for the workshop, bring one real process you want to improve."}</p>
        <div><PremiumCTA href={autnmousEvents[0].registrationUrl}>{autnmousEvents[0].cta[locale]}</PremiumCTA><Link href="#build-ai-assistant" className="autnmous-secondary-cta">{es ? "Ver el taller de $500" : "See the $500 workshop"}<ArrowRight /></Link></div>
      </section>
    </div>
  );
}
