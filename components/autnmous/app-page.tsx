"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  FileCheck2,
  ImageIcon,
  MessageSquareText,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  UsersRound,
  Video,
  WandSparkles,
  X,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { AlmaMark, ProductIcon, ProductStatus } from "@/components/autnmous/product-ui";
import { PremiumCTA } from "@/components/ui/premium-cta";
import { IalmaTeam } from "@/components/autnmous/ialma-team";
import { PlatformHome } from "@/components/platform-marketing";
import { SeaintBookingGrowthDemo, SeaintBookingPillars } from "@/components/seaint-booking-growth-demo";
import {
  appById,
  appEngagementDestination,
  appEngagementLabel,
  type AutnmousAppId,
} from "@/lib/autnmous-apps";

const officeTabs = ["overview", "customers", "projects", "tasks", "calendar"] as const;
type OfficeTab = (typeof officeTabs)[number];

function OfficeVisual() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [activeTab, setActiveTab] = useState<OfficeTab>("overview");
  const [searchOpen, setSearchOpen] = useState(false);
  const [tasks, setTasks] = useState([es ? "Confirmar visita" : "Confirm site visit", es ? "Revisar cotización" : "Review estimate"]);
  const labels: Record<OfficeTab, string> = {
    overview: es ? "Resumen" : "Overview",
    customers: es ? "Clientes" : "Customers",
    projects: es ? "Proyectos" : "Projects",
    tasks: es ? "Tareas" : "Tasks",
    calendar: es ? "Calendario" : "Calendar",
  };
  const headings: Record<OfficeTab, string> = {
    overview: es ? "La operación está bajo control." : "The operation is under control.",
    customers: es ? "Cada cliente conserva su contexto." : "Every customer keeps their context.",
    projects: es ? "Siete proyectos avanzan con responsables claros." : "Seven projects are moving with clear owners.",
    tasks: es ? "El trabajo prioritario está listo para asignar." : "Priority work is ready to assign.",
    calendar: es ? "Las visitas y entregas están coordinadas." : "Visits and delivery dates are coordinated.",
  };
  const addTask = () => setTasks((current) => [...current, es ? `Nueva tarea ${current.length + 1}` : `New task ${current.length + 1}`]);

  return (
    <div className="autnmous-product-screen office-screen">
      <header>
        <span><i />OFFICE · {es ? "CENTRO OPERATIVO" : "OPERATIONS"}</span>
        <div>
          {searchOpen && <input autoFocus aria-label={es ? "Buscar en vista previa" : "Search preview"} placeholder={es ? "Buscar clientes o trabajo" : "Search customers or work"} />}
          <button type="button" aria-label={searchOpen ? (es ? "Cerrar búsqueda" : "Close search") : (es ? "Buscar" : "Search")} aria-pressed={searchOpen} onClick={() => setSearchOpen((value) => !value)}>{searchOpen ? <X /> : <Search />}</button>
          <button type="button" aria-label={es ? "Agregar tarea de demostración" : "Add demo task"} onClick={addTask}><Plus /></button>
        </div>
      </header>
      <div className="office-screen-grid">
        <aside><b>A</b>{officeTabs.map((item) => <button type="button" className={activeTab === item ? "active" : ""} aria-pressed={activeTab === item} onClick={() => setActiveTab(item)} key={item}>{labels[item]}</button>)}</aside>
        <main>
          <div className="screen-welcome"><span>{es ? "VISTA PREVIA · DATOS SIMULADOS" : "PRODUCT PREVIEW · SIMULATED DATA"}</span><h3>{headings[activeTab]}</h3></div>
          <div className="screen-stats"><article><small>{es ? "PROSPECTOS" : "LEADS"}</small><b>18</b><em>+12%</em></article><article><small>{es ? "PROYECTOS" : "PROJECTS"}</small><b>07</b><em>ACTIVE</em></article><article><small>{es ? "APROBACIONES" : "APPROVALS"}</small><b>03</b><em>REVIEW</em></article></div>
          <section className="screen-task-board"><header><b>{labels[activeTab].toUpperCase()}</b><button type="button" onClick={addTask}><Plus />{es ? "Agregar" : "Add"}</button></header>{tasks.slice(0, activeTab === "overview" ? 2 : 3).map((task, index) => <article key={`${task}-${index}`}><CircleDot /><span><b>{activeTab === "customers" ? `${index ? "Jordan Lee" : "Maria Santos"} · ${task}` : task}</b><small>{index % 2 ? "Maya · 2:30 PM" : "Alex · Today"}</small></span><MoreHorizontal aria-hidden="true" /></article>)}</section>
        </main>
        <section className="screen-activity"><span>{es ? "ACTIVIDAD SIMULADA" : "SIMULATED ACTIVITY"}</span>{[es ? "Prospecto calificado" : "Lead qualified", es ? "Cotización preparada" : "Estimate prepared", es ? "Cliente actualizado" : "Customer updated"].map((item, index) => <article key={item}><i /><span><b>{item}</b><small>{index + 2} min ago</small></span></article>)}</section>
      </div>
    </div>
  );
}

function SitesVisual() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [tab, setTab] = useState(0);
  const [estimateOpen, setEstimateOpen] = useState(false);
  return (
    <div className="autnmous-product-screen sites-screen">
      <header><span><i />SEAINT BOOKING · {es ? "VISTA PREVIA" : "PRODUCT PREVIEW"}</span><div>{["HOME", "SERVICES", "BOOK"].map((item, index) => <button type="button" className={tab === index ? "active" : ""} aria-pressed={tab === index} onClick={() => setTab(index)} key={item}>{item}</button>)}</div></header>
      <main>
        <nav><b>{es ? "TU EMPRESA" : "YOUR COMPANY"}</b><span>{es ? "Servicios · Trabajo · Contacto" : "Services · Work · Contact"}</span></nav>
        {!estimateOpen ? <>
          <div className="sites-preview-copy"><small>{es ? "SERVICIO PROFESIONAL" : "PROFESSIONAL SERVICE"}</small><h3>{tab === 2 ? (es ? "Agenda tu proyecto." : "Book your project.") : tab === 1 ? (es ? "Trabajo claro. Resultados reales." : "Clear work. Real results.") : (es ? "Tu próximo proyecto empieza aquí." : "Your next project starts here.")}</h3><p>{es ? "Una experiencia rápida para llamar, escribir o solicitar una cita." : "A fast experience to call, text, or request an appointment."}</p><button type="button" onClick={() => setEstimateOpen(true)}>{es ? "Solicitar cotización" : "Request an estimate"}<ArrowRight /></button></div>
          <div className="sites-preview-card"><CalendarDays /><b>{es ? "Próxima disponibilidad" : "Next availability"}</b><span>Tuesday · 2:30 PM</span><i /></div>
        </> : <div className="sites-estimate-preview" role="region" aria-label={es ? "Formulario de cotización simulado" : "Simulated estimate form"}><button type="button" aria-label={es ? "Cerrar formulario" : "Close form"} onClick={() => setEstimateOpen(false)}><X /></button><small>{es ? "VISTA PREVIA · NO SE ENVÍA" : "PRODUCT PREVIEW · NOTHING SENDS"}</small><h3>{es ? "Solicita una cotización." : "Request an estimate."}</h3><label>{es ? "Tipo de proyecto" : "Project type"}<select defaultValue=""><option value="">—</option><option>{es ? "Remodelación" : "Remodel"}</option><option>{es ? "Reparación" : "Repair"}</option></select></label><label>{es ? "Fecha preferida" : "Preferred date"}<input type="date" /></label><button type="button" onClick={() => setEstimateOpen(false)}><Check />{es ? "Simular solicitud" : "Simulate request"}</button></div>}
      </main>
    </div>
  );
}

function IalmaVisual() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const [prepared, setPrepared] = useState(false);
  const prompts = es ? ["¿Qué requiere atención?", "Resume los prospectos nuevos", "Prepara el seguimiento"] : ["What needs attention?", "Summarize new leads", "Prepare follow-up"];
  return (
    <div className="autnmous-product-screen ialma-screen">
      <header><AlmaMark label="iALMA" /><span><i />{es ? "CONECTADA A OFFICE" : "CONNECTED TO OFFICE"}</span></header>
      <main><aside><small>{es ? "PREGUNTAS SUGERIDAS" : "SUGGESTED"}</small>{prompts.map((prompt, index) => <button type="button" className={active === index ? "active" : ""} aria-pressed={active === index} onClick={() => { setActive(index); setPrepared(false); }} key={prompt}>{prompt}<ChevronRight /></button>)}</aside><section><span><Sparkles />iALMA · {es ? "RESPUESTA EXPLICABLE" : "EXPLAINED RESPONSE"}</span><h3>{prepared ? (es ? "Tres acciones están preparadas y esperando tu aprobación." : "Three actions are prepared and waiting for your approval.") : (es ? "Encontré tres decisiones que pueden desbloquear trabajo hoy." : "I found three decisions that can unblock work today.")}</h3><article><b>01</b><span>{prepared ? (es ? "Borrador de cotización · no enviado" : "Estimate draft · not sent") : (es ? "Cotización lista para aprobación" : "Estimate ready for approval")}</span><ShieldCheck /></article><article><b>02</b><span>{prepared ? (es ? "Responsable sugerido · sin asignar" : "Suggested owner · not assigned") : (es ? "Visita sin responsable asignado" : "Site visit needs an owner")}</span><UsersRound /></article><article><b>03</b><span>{prepared ? (es ? "Respuesta preparada · no enviada" : "Reply prepared · not sent") : (es ? "Respuesta de cliente pendiente" : "Customer response pending")}</span><MessageSquareText /></article><div>{prepared ? <button type="button" onClick={() => setPrepared(false)}><RotateCcw />{es ? "Reiniciar vista previa" : "Reset preview"}</button> : <button type="button" onClick={() => setPrepared(true)}>{es ? "Preparar acciones" : "Prepare actions"}</button>}<small>{es ? "Nada se envía sin aprobación" : "Nothing sends without approval"}</small></div></section></main>
    </div>
  );
}

function NocturaiVisual() {
  const { locale } = useLocale();
  const es = locale === "es";
  const modes = [
    { id: "image", icon: ImageIcon, label: es ? "Imagen" : "Image", prompt: es ? "Campaña editorial de joyería en oro, luz de estudio suave, fondo marfil, lujo moderno." : "Editorial gold jewelry campaign, soft studio light, ivory backdrop, modern luxury." },
    { id: "video", icon: Video, label: "Video", prompt: es ? "Video cinematográfico de 15 segundos con movimiento lento, reflejos plateados y transición de producto." : "15-second cinematic product film with slow motion, silver reflections, and a seamless reveal." },
    { id: "campaign", icon: WandSparkles, label: es ? "Campaña" : "Campaign", prompt: es ? "Sistema visual completo para lanzamiento: anuncios, contenido social, portada y video corto." : "Complete launch visual system: advertisements, social content, hero image, and short-form video." },
  ] as const;
  type CreativeMode = (typeof modes)[number]["id"];
  const [mode, setMode] = useState<CreativeMode>("image");
  const [model, setModel] = useState("ALMA AUTO");
  const [prompt, setPrompt] = useState<string>(modes[0].prompt);
  const [generated, setGenerated] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [referenceAdded, setReferenceAdded] = useState(false);
  const selectMode = (next: CreativeMode) => {
    const selected = modes.find((item) => item.id === next)!;
    setMode(next);
    setPrompt(selected.prompt);
    setGenerated(false);
  };
  const activeMode = modes.find((item) => item.id === mode)!;
  const ActiveIcon = activeMode.icon;
  const workflow = es ? ["Dirección interpretada", "Estilo de marca aplicado", "Recursos preparados"] : ["Direction interpreted", "Brand style applied", "Assets prepared"];
  return (
    <div className="autnmous-product-screen nocturai-screen">
      <header><span><i />NOCTURAI · {es ? "ESTUDIO CREATIVO" : "CREATIVE STUDIO"}</span><b>{es ? "ACCESO ANTICIPADO" : "EARLY ACCESS"}</b></header>
      <main>
        <section className="nocturai-creator">
          <small>{es ? "VISTA PREVIA · GENERACIÓN SIMULADA" : "PRODUCT PREVIEW · SIMULATED GENERATION"}</small>
          <div className="nocturai-mode-tabs" role="tablist" aria-label={es ? "Tipo de creación" : "Creation type"}>{modes.map((item) => { const Icon = item.icon; return <button type="button" role="tab" aria-selected={mode === item.id} className={mode === item.id ? "active" : ""} key={item.id} onClick={() => selectMode(item.id)}><Icon />{item.label}</button>; })}</div>
          <label><span>{es ? "Describe lo que quieres crear" : "Describe what you want to create"}</span><textarea aria-label={es ? "Instrucción creativa" : "Creative prompt"} value={prompt} onChange={(event) => { setPrompt(event.target.value); setGenerated(false); }} /></label>
          <button type="button" className={`nocturai-reference ${referenceAdded ? "added" : ""}`} aria-pressed={referenceAdded} onClick={() => { setReferenceAdded((value) => !value); setGenerated(false); }}><Upload /><span><b>{referenceAdded ? (es ? "Referencia de producto agregada" : "Product reference added") : (es ? "Agregar referencias" : "Add references")}</b><small>{es ? "Marca, producto, estilo o persona" : "Brand, product, style, or person"}</small></span><i>{referenceAdded ? (es ? "AGREGADA" : "ADDED") : (es ? "VISTA PREVIA" : "PREVIEW")}</i></button>
          <div className="nocturai-controls"><div className="nocturai-model"><span><small>{es ? "RUTA DEL MODELO" : "MODEL ROUTE"}</small><b>{model}</b></span><button type="button" aria-expanded={advanced} onClick={() => setAdvanced((value) => !value)}><MoreHorizontal />{es ? "Avanzado" : "Advanced"}</button>{advanced && <div>{["ALMA AUTO", "FAST", "PRO", "MAX"].map((item) => <button type="button" key={item} aria-pressed={model === item} className={model === item ? "active" : ""} onClick={() => { setModel(item); setGenerated(false); }}>{item}</button>)}</div>}</div><button type="button" className="nocturai-generate" onClick={() => setGenerated((value) => !value)}>{generated ? <RotateCcw /> : <Sparkles />}{generated ? (es ? "Reiniciar vista" : "Reset preview") : (es ? "Simular generación" : "Simulate generation")}</button></div>
        </section>
        <aside className="nocturai-output">
          <span><CircleDot />{es ? "SALIDA CREATIVA" : "CREATIVE OUTPUT"}</span>
          <div className={`nocturai-canvas mode-${mode} ${generated ? "generated" : ""}`}><ActiveIcon /><small>{generated ? `${activeMode.label} · ${model}` : (es ? "ESPERANDO INSTRUCCIÓN" : "AWAITING GENERATION")}</small><strong>{generated ? (es ? "Colección creativa lista para revisar." : "Creative set ready for review.") : (es ? "Tu resultado aparecerá aquí." : "Your result will appear here.")}</strong>{generated && <div aria-hidden="true"><i /><i /><i /></div>}</div>
          <div className="nocturai-workflow">{workflow.map((item, index) => <article key={item} className={generated ? "done" : index === 0 ? "active" : ""}><Check /><span>{item}</span></article>)}</div>
          <p>{es ? "Esta demostración no genera, sube ni guarda contenido. La aplicación NOCTURAI conecta proveedores de generación por separado." : "This demonstration does not generate, upload, or save media. The NOCTURAI application connects generation providers separately."}</p>
        </aside>
      </main>
    </div>
  );
}

function VoynueVisual() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [selected, setSelected] = useState(1);
  return <div className="autnmous-product-screen voynue-screen"><header><span><i />VOYNUE · {es ? "SEMANA DE EVENTOS" : "EVENT WEEK"}</span><span>{String(selected + 1).padStart(2, "0")} / 05</span></header><main><aside><small>{es ? "CALENDARIO" : "CALENDAR"}</small>{["12", "13", "14", "15", "16"].map((day, index) => <button type="button" aria-label={`${es ? "Seleccionar día" : "Select day"} ${day}`} className={selected === index ? "active" : ""} onClick={() => setSelected(index)} key={day}><span>{["MON", "TUE", "WED", "THU", "FRI"][index]}</span><b>{day}</b></button>)}</aside><section><span>{es ? "EVENTO SIMULADO" : "SIMULATED EVENT"}</span><h3>{es ? "Recepción · Jardín Norte" : "Reception · North Garden"}</h3><div className="voynue-timeline"><article><Clock3 /><span><b>2:00 PM</b><small>{es ? "Acceso proveedores" : "Vendor access"}</small></span></article><article><UsersRound /><span><b>4:30 PM</b><small>{es ? "Llegada invitados" : "Guest arrival"}</small></span></article><article><FileCheck2 /><span><b>6:00 PM</b><small>{es ? "Programa principal" : "Main program"}</small></span></article></div></section><aside><small>{es ? "EQUIPOS" : "TEAMS"}</small><strong>06</strong><span>{es ? "Todos confirmados" : "All confirmed"}</span><i /></aside></main></div>;
}

function IndustryVisual({ id }: { id: "construction" | "real-estate" }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const [expanded, setExpanded] = useState(false);
  const construction = id === "construction";
  const stages = construction ? (es ? ["Prospecto", "Visita", "Cotización", "Proyecto"] : ["Lead", "Site visit", "Estimate", "Project"]) : (es ? ["Consulta", "Recorrido", "Oferta", "Cierre"] : ["Inquiry", "Showing", "Offer", "Close"]);
  return <div className={`autnmous-product-screen industry-screen industry-${id}`}><header><span><i />{construction ? "CONSTRUCTION" : "REAL ESTATE"} · CONTROL</span><b>ENTERPRISE PILOT</b></header><main><div className="industry-pipeline">{stages.map((item, index) => <article key={item}><span>0{index + 1}</span><b>{item}</b><strong>{[14, 8, 5, 2][index]}</strong><i /></article>)}</div><section><small>{es ? "SEÑAL SIMULADA DE ALMA" : "SIMULATED ALMA SIGNAL"}</small><h3>{construction ? (es ? "Dos cotizaciones pueden convertirse esta semana." : "Two estimates can convert this week.") : (es ? "Tres clientes necesitan seguimiento antes del viernes." : "Three clients need follow-up before Friday.")}</h3><div><span>{construction ? (es ? "Valor de propuestas" : "Proposal value") : (es ? "Pipeline activo" : "Active pipeline")}</span><b>{construction ? "$84,200" : "$1.2M"}</b></div><button type="button" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>{expanded ? (es ? "Ocultar trabajo" : "Hide priority work") : (es ? "Ver trabajo prioritario" : "View priority work")}<ArrowRight /></button>{expanded && <ul className="industry-priority-preview"><li><Check />{construction ? (es ? "Revisar margen de cocina" : "Review kitchen margin") : (es ? "Confirmar recorrido de Jordan" : "Confirm Jordan showing")}</li><li><Check />{construction ? (es ? "Asignar visita de campo" : "Assign field visit") : (es ? "Preparar resumen de oferta" : "Prepare offer brief")}</li></ul>}</section></main></div>;
}

function ProductVisual({ id }: { id: AutnmousAppId }) {
  if (id === "office") return <OfficeVisual />;
  if (id === "sites") return <SitesVisual />;
  if (id === "ialma") return <IalmaVisual />;
  if (id === "nocturai") return <NocturaiVisual />;
  if (id === "voynue") return <VoynueVisual />;
  return <IndustryVisual id={id} />;
}

export function AutnmousAppPage({ id }: { id: AutnmousAppId }) {
  const app = appById(id);
  const { locale } = useLocale();
  const es = locale === "es";
  const destination = appEngagementDestination(app);
  const engagementLabel = appEngagementLabel(app, locale);
  const isSites = id === "sites";
  return (
    <div className={`autnmous-detail detail-${id}`} style={{ "--product-accent": app.accent } as React.CSSProperties}>
      <section className="autnmous-detail-hero autnmous-section"><div><ProductStatus status={app.availability} /><span className="autnmous-kicker">{app.eyebrow[locale]}</span><h1>{app.headline[locale]}</h1><p>{app.description[locale]}</p><div>{isSites ? <Link className="autnmous-primary-cta" href="/templates">{es ? "Explorar diseños" : "Explore designs"}<ArrowRight /></Link> : <PremiumCTA href={destination} className="autnmous-primary-cta">{engagementLabel}</PremiumCTA>}<Link className="autnmous-secondary-cta" href={isSites ? "/pricing" : "/apps"}>{isSites ? (es ? "Ver paquetes" : "View packages") : (es ? "Todos los productos" : "All products")}<ArrowRight /></Link></div></div><ProductVisual id={id} /></section>
      {id === "ialma" && <section className="autnmous-ialma-detail autnmous-section"><div className="autnmous-section-heading"><span>01 · iALMA {es ? "ESPECIALISTAS" : "SPECIALISTS"}</span><h2>{es ? "Conoce la inteligencia detrás del trabajo." : "Meet the intelligence behind the work."}</h2><p>{es ? "Elige un especialista para ver cómo ayuda, qué prepara y dónde conserva el control humano." : "Choose a specialist to see how it helps, what it prepares, and where human control stays in place."}</p></div><IalmaTeam /></section>}
      {isSites && <SeaintBookingPillars />}
      {isSites && <SeaintBookingGrowthDemo />}
      {isSites && <section className="sites-existing-platform"><PlatformHome /></section>}
      <section className="autnmous-capabilities autnmous-section"><div className="autnmous-section-heading"><span>{id === "ialma" ? "02" : isSites ? "03" : "01"} · {es ? "CAPACIDADES" : "CAPABILITIES"}</span><h2>{es ? "Diseñado alrededor del resultado." : "Designed around the outcome."}</h2></div><div>{app.capabilities[locale].map((item, index) => <article key={item}><span>0{index + 1}</span><Check /><h3>{item}</h3><p>{es ? "Conectado al contexto compartido del ecosistema y visible para las personas correctas." : "Connected to shared ecosystem context and visible to the right people."}</p></article>)}</div></section>
      <section className="autnmous-outcomes autnmous-section"><div><span>{isSites ? "04" : "02"} · {es ? "IMPACTO OPERATIVO" : "OPERATING IMPACT"}</span><h2>{es ? "Menos herramientas aisladas. Más claridad." : "Fewer disconnected tools. More clarity."}</h2></div><div>{app.outcomes[locale].map((item, index) => <article key={item}><b>{String(index + 1).padStart(2, "0")}</b><span>{item}</span></article>)}</div></section>
      <section className="autnmous-detail-cta autnmous-section"><ProductIcon id={id} size={30} /><span>{app.name}</span><h2>{isSites ? (es ? "Empieza con el sistema que convierte visitas en clientes." : "Start with the system that turns visits into customers.") : (es ? "Ve cómo encaja en tu operación." : "See how it fits your operation.")}</h2><PremiumCTA href={isSites ? "/start?plan=ready-website" : destination} className="autnmous-primary-cta">{isSites ? (es ? "Crear mi sitio" : "Build my website") : engagementLabel}</PremiumCTA></section>
    </div>
  );
}
