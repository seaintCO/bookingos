"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BellRing,
  CalendarCheck2,
  Check,
  ChevronRight,
  CircleDot,
  MessageSquareText,
  Mic,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { AlmaMark, ProductIcon, ProductStatus, ProductTile } from "@/components/autnmous/product-ui";
import { IalmaTeam } from "@/components/autnmous/ialma-team";
import { BookingLink } from "@/components/ui/premium-cta";
import { useLocale } from "@/components/locale-provider";
import { appActionLabel, appDestination, autnmousApps, type AutnmousAppId } from "@/lib/autnmous-apps";
import { autnmousEvents } from "@/lib/autnmous-events";

const coreApps = autnmousApps.filter((app) => ["office", "sites", "ialma", "nocturai", "voynue"].includes(app.id));
const industryApps = autnmousApps.filter((app) => ["construction", "real-estate"].includes(app.id));

function CommandCenter() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [active, setActive] = useState<AutnmousAppId>("office");
  const [activity, setActivity] = useState(0);
  const selected = autnmousApps.find((app) => app.id === active)!;
  const activities = es
    ? ["Prospecto calificado y listo para asignar", "Visita confirmada para mañana · 9:30", "Borrador preparado · esperando aprobación", "Tarea de seguimiento completada"]
    : ["Lead qualified and ready to assign", "Site visit confirmed for tomorrow · 9:30", "Response prepared · awaiting approval", "Follow-up task completed"];
  const cycleActivity = () => setActivity((value) => (value + 1) % activities.length);
  return (
    <div className="autnmous-command" style={{ "--product-accent": selected.accent } as React.CSSProperties}>
      <header><span><i />AUTNMOUS COMMAND CENTER</span><span>{es ? "VISTA PREVIA · DATOS SIMULADOS" : "PRODUCT PREVIEW · SIMULATED DATA"}</span></header>
      <div className="autnmous-command-body">
        <aside>
          {coreApps.slice(0, 4).map((app) => <button type="button" key={app.id} aria-label={app.name} className={active === app.id ? "active" : ""} onClick={() => setActive(app.id)}><ProductIcon id={app.id}/><span>{app.name.replace("AUTNMOUS ", "")}</span></button>)}
        </aside>
        <section className="autnmous-command-main">
          <div className="autnmous-command-heading"><span><ProductIcon id={selected.id}/></span><div><small>{selected.eyebrow[locale]}</small><b>{selected.name}</b></div><ProductStatus status={selected.availability}/></div>
          <div className="autnmous-command-metrics">
            <article><small>{es ? "ACTIVIDAD" : "ACTIVITY"}</small><strong>24</strong><span>+8.4%</span></article>
            <article><small>{es ? "TRABAJO ABIERTO" : "OPEN WORK"}</small><strong>12</strong><span>{es ? "4 del equipo" : "4 team members"}</span></article>
            <article><small>{es ? "APROBACIONES" : "APPROVALS"}</small><strong>03</strong><span>{es ? "Revisión requerida" : "Review required"}</span></article>
          </div>
          <div className="autnmous-command-feed">
            <span>{es ? "SEÑAL OPERATIVA" : "OPERATING SIGNAL"}</span>
            <button type="button" onClick={cycleActivity}><span><CircleDot/><b>{activities[activity]}</b><small>ALMA · {es ? "ahora" : "now"}</small></span><ChevronRight/></button>
            <div className="autnmous-signal-line"><i/><i/><i/><i/><i/></div>
          </div>
        </section>
        <aside className="autnmous-command-rail">
          <AlmaMark />
          <small>{es ? "ESTADO DEL ECOSISTEMA" : "ECOSYSTEM STATUS"}</small>
          <strong>{es ? "Operando normalmente" : "Operating normally"}</strong>
          <div><span>Office</span><i/><b>99.9%</b></div><div><span>Sites</span><i/><b>100%</b></div><div><span>ALMA</span><i/><b>{es ? "Activa" : "Active"}</b></div>
          <button type="button" onClick={cycleActivity}><Play/>{es ? "Ejecutar siguiente señal" : "Run next signal"}</button>
        </aside>
      </div>
    </div>
  );
}

function EcosystemMap() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="autnmous-map-section autnmous-section">
      <div className="autnmous-section-heading centered"><span>01 · {es ? "EL ECOSISTEMA" : "THE ECOSYSTEM"}</span><h2>{es ? "Un núcleo. Sistemas especializados." : "One core. Specialized systems."}</h2><p>{es ? "ALMA coordina el contexto entre cada producto, mientras tú eliges únicamente las capacidades que tu empresa necesita." : "ALMA coordinates context across every product while you choose only the capabilities your business needs."}</p></div>
      <div className="autnmous-ecosystem-map">
        <div className="autnmous-orbit orbit-one"/><div className="autnmous-orbit orbit-two"/>
        <div className="autnmous-map-core"><AlmaMark/><strong>ALMA</strong><small>{es ? "INTELIGENCIA Y ORQUESTACIÓN" : "INTELLIGENCE + ORCHESTRATION"}</small></div>
        {coreApps.map((app, index) => <Link key={app.id} href={app.internalHref} className={`map-node map-node-${index + 1}`} style={{ "--product-accent": app.accent } as React.CSSProperties}><ProductIcon id={app.id}/><span>{app.name.replace("AUTNMOUS ", "")}</span></Link>)}
      </div>
      <p className="autnmous-map-caption">{es ? "SEAINT Intelligence desarrolla la infraestructura. ALMA la coordina. AUTNMOUS la convierte en productos operativos." : "SEAINT Intelligence develops the infrastructure. ALMA coordinates it. AUTNMOUS turns it into operating products."}</p>
    </section>
  );
}

function AvailableNow() {
  const { locale } = useLocale();
  const es = locale === "es";
  const booking = autnmousApps.find((app) => app.id === "sites")!;
  return (
    <section className="autnmous-available-now autnmous-section" style={{ "--product-accent": booking.accent } as React.CSSProperties}>
      <div className="available-now-copy">
        <ProductStatus status={booking.availability} />
        <span>01 · SEAINT BOOKING</span>
        <h2>{es ? "Convierte visitantes en prospectos, citas y reseñas reales." : "Turn visitors into leads, appointments, and trusted reviews."}</h2>
        <p>{es ? "Sitios profesionales, reservas, formularios inteligentes, captación, seguimiento y solicitudes de reseña para pequeños negocios." : "Professional websites, booking, smart intake, lead capture, customer follow-up, and review requests for small businesses."}</p>
        <div><Link className="autnmous-primary-cta" href="/apps/sites">{es ? "Explorar SEAINT Booking" : "Explore SEAINT Booking"}<ArrowRight /></Link><Link className="autnmous-secondary-cta" href="/start?plan=ready-website">{es ? "Crear mi sitio" : "Build my website"}<ArrowRight /></Link></div>
      </div>
      <div className="available-now-flow" aria-label={es ? "Flujo de crecimiento del cliente" : "Customer growth flow"}>
        {[es ? "Sitio" : "Website", es ? "Prospecto" : "Lead", es ? "Reserva" : "Booking", es ? "Seguimiento" : "Follow-up", es ? "Reseña honesta" : "Honest review"].map((item, index) => <span key={item}><i>{String(index + 1).padStart(2, "0")}</i><b>{item}</b>{index < 4 && <ArrowRight />}</span>)}
      </div>
    </section>
  );
}

function AppsGrid() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="autnmous-apps-section autnmous-section">
      <div className="autnmous-section-heading"><span>02 · {es ? "PRODUCTOS MODULARES" : "MODULAR PRODUCTS"}</span><h2>{es ? "Empieza con un sistema. Expande sin reconstruir." : "Start with one system. Expand without rebuilding."}</h2></div>
      <div className="autnmous-product-grid">
        {coreApps.map((app) => <ProductTile app={app} key={app.id}><Link href={appDestination(app)}>{appActionLabel(app, locale)}<ArrowRight/></Link></ProductTile>)}
      </div>
      <Link href="/apps" className="autnmous-inline-link">{es ? "Ver todo el ecosistema" : "View the complete ecosystem"}<ArrowRight/></Link>
    </section>
  );
}

function WorkflowVision() {
  const { locale } = useLocale();
  const es = locale === "es";
  const stages = es ? ["Un cliente pregunta", "ALMA entiende la intención", "El sistema correcto responde", "Tu equipo aprueba y entrega"] : ["A customer asks", "ALMA understands intent", "The right system responds", "Your team approves and delivers"];
  return (
    <section className="autnmous-workflow-section autnmous-section">
      <div className="autnmous-section-heading centered"><span>03 · {es ? "UNA EXPERIENCIA CONECTADA" : "ONE CONNECTED EXPERIENCE"}</span><h2>{es ? "El trabajo se mueve. El contexto permanece." : "Work moves. Context stays."}</h2></div>
      <div className="autnmous-workflow">
        {stages.map((stage, index) => <article key={stage}><span>0{index + 1}</span><div>{index === 0 ? <MessageSquareText/> : index === 1 ? <Sparkles/> : index === 2 ? <CalendarCheck2/> : <ShieldCheck/>}</div><h3>{stage}</h3>{index < stages.length - 1 && <i><ArrowRight/></i>}</article>)}
      </div>
    </section>
  );
}

function IalmaDemo() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="autnmous-ialma-section autnmous-section">
      <div className="autnmous-ialma-copy"><span className="autnmous-kicker">04 · iALMA</span><h2>{es ? "Inteligencia que se siente como parte de tu equipo." : "Intelligence that feels like part of your team."}</h2><p>{es ? "Especialistas de IA visibles, bilingües y conectados al contexto de tu operación. Preparan el trabajo; tú conservas la decisión." : "Visible, bilingual AI specialists connected to your operating context. They prepare the work; you keep the decision."}</p><Link href="/apps/ialma">{es ? "Conocer todo iALMA" : "Explore all of iALMA"}<ArrowRight/></Link></div>
      <IalmaTeam compact />
    </section>
  );
}

function IndustrySystems() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="autnmous-industry-section autnmous-section">
      <div className="autnmous-section-heading"><span>05 · {es ? "SISTEMAS DE INDUSTRIA" : "INDUSTRY SYSTEMS"}</span><h2>{es ? "La plataforma se adapta al trabajo, no al revés." : "The platform adapts to the work—not the other way around."}</h2></div>
      <div className="autnmous-industry-grid">{industryApps.map((app) => <Link key={app.id} href={app.internalHref} style={{ "--product-accent": app.accent } as React.CSSProperties}><div><ProductIcon id={app.id} size={28}/><ProductStatus status={app.availability}/></div><span>{app.eyebrow[locale]}</span><h3>{app.name}</h3><p>{app.summary[locale]}</p><ul>{app.capabilities[locale].slice(0, 3).map((item) => <li key={item}><Check/>{item}</li>)}</ul><b>{es ? "Explorar sistema" : "Explore system"}<ArrowRight/></b></Link>)}</div>
    </section>
  );
}

function MobileAnnouncement() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="autnmous-mobile-section autnmous-section">
      <div className="autnmous-phone" aria-label={es ? "Vista previa móvil" : "Mobile preview"}><div><span>9:41</span><i/></div><header><b>AUTNMOUS</b><BellRing/></header><main><small>{es ? "BUENOS DÍAS" : "GOOD MORNING"}</small><h3>{es ? "Tu negocio está en movimiento." : "Your business is moving."}</h3><article><span><UsersRound/>4</span><small>{es ? "Nuevos prospectos" : "New leads"}</small></article><article><span><CalendarCheck2/>3</span><small>{es ? "Visitas de hoy" : "Visits today"}</small></article><Link href="/apps/ialma" aria-label={es ? "Abrir vista previa de iALMA" : "Open iALMA preview"}><Mic/>{es ? "Preguntar a ALMA" : "Ask ALMA"}</Link></main></div>
      <div><span className="autnmous-kicker">06 · AUTNMOUS MOBILE</span><h2>{es ? "Tu operación, contigo." : "Your operation, with you."}</h2><p>{es ? "Una experiencia móvil para revisar señales, aprobar trabajo y mantener a tu equipo alineado desde cualquier lugar." : "A mobile experience for reviewing signals, approving work, and keeping your team aligned from anywhere."}</p><span className="autnmous-coming-chip"><Smartphone/>{es ? "Próximamente" : "Coming soon"}</span><Link href="/mobile">{es ? "Ver la visión móvil" : "See the mobile vision"}<ArrowRight/></Link></div>
    </section>
  );
}

function EventsSpotlight() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="home-events autnmous-section">
      <div className="home-events-copy">
        <span className="autnmous-kicker">07 · {es ? "PRÓXIMOS TALLERES" : "UPCOMING WORKSHOPS"}</span>
        <small>{es ? "DIRIGIDOS POR NUESTROS DESARROLLADORES Y FUNDADORES" : "LED BY OUR DEVELOPERS AND FOUNDERS"}</small>
        <h2>{es ? "Aprende con las personas que están construyendo AUTNMOUS." : "Learn with the people building AUTNMOUS."}</h2>
        <p>{es ? "Dos sesiones pequeñas y prácticas: descubre cómo funciona el trabajo agéntico el 15 de agosto y construye tu propio asistente de IA el 22 de agosto. Solo 20 personas por experiencia." : "Two small, practical sessions: understand agentic work on August 15 and build your own AI assistant on August 22. Only 20 people per experience."}</p>
        <Link href="/events" className="autnmous-primary-cta">{es ? "Ver talleres y eventos" : "View workshops and events"}<ArrowRight /></Link>
      </div>
      <div className="home-events-list">
        {autnmousEvents.map((event) => <Link href={`/events#${event.id}`} key={event.id}><span>{event.date[locale].replace(", 2026", "")}</span><strong>{event.title[locale]}</strong><small>{event.priceLabel[locale]} · {event.capacity} {es ? "personas máximo" : "people maximum"}</small><ArrowRight /></Link>)}
      </div>
    </section>
  );
}

export function AutnmousMarketing() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <>
      <section className="autnmous-hero autnmous-section">
        <div className="autnmous-hero-glow"/>
        <div className="autnmous-hero-copy">
          <span className="autnmous-kicker">AUTNMOUS · {es ? "EL ECOSISTEMA CONECTADO DE NEGOCIOS" : "THE CONNECTED BUSINESS ECOSYSTEM"}</span>
          <h1>{es ? <>Un ecosistema.<br/><em>Cada sistema con un trabajo claro.</em></> : <>One ecosystem.<br/><em>Every system with a clear job.</em></>}</h1>
          <p>{es ? "Construye el recorrido de tus clientes, opera tu negocio y conecta sistemas inteligentes desde un ecosistema modular—desarrollado por SEAINT Intelligence y coordinado por ALMA." : "Build your customer journey, operate your business, and connect intelligent systems through one modular ecosystem—developed by SEAINT Intelligence and powered by ALMA."}</p>
          <div><Link className="autnmous-primary-cta" href="/apps">{es ? "Explorar el ecosistema" : "Explore the ecosystem"}<ArrowRight /></Link><Link className="autnmous-secondary-cta" href="/apps/sites">{es ? "Empezar con SEAINT Booking" : "Start with SEAINT Booking"}<ArrowRight/></Link></div>
          <small><ShieldCheck/>{es ? "Diseñado para control humano, expansión modular y claridad operativa." : "Designed for human control, modular expansion, and operational clarity."}</small>
        </div>
        <CommandCenter/>
      </section>
      <AvailableNow/>
      <EcosystemMap/>
      <AppsGrid/>
      <WorkflowVision/>
      <IalmaDemo/>
      <IndustrySystems/>
      <MobileAnnouncement/>
      <EventsSpotlight/>
      <section className="autnmous-final-cta autnmous-section"><span>08 · {es ? "CONSTRUYE TU ECOSISTEMA" : "BUILD YOUR ECOSYSTEM"}</span><h2>{es ? "Empieza con lo que necesitas. Conecta lo que sigue." : "Start with what you need. Connect what comes next."}</h2><p>{es ? "Cuéntanos cómo opera tu empresa y te mostraremos el sistema correcto para comenzar." : "Tell us how your business operates and we will show you the right system to start with."}</p><div><BookingLink className="autnmous-primary-cta">{es ? "Agendar una demo" : "Book a demo"}</BookingLink><Link href="/pricing" className="autnmous-secondary-cta">{es ? "Ver precios" : "View pricing"}<ArrowRight/></Link></div></section>
    </>
  );
}
