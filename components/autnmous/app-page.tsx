"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarDays, Check, ChevronRight, CircleDot, Clock3, FileCheck2, MessageSquareText, MoreHorizontal, Plus, Search, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { AlmaMark, ProductIcon, ProductStatus } from "@/components/autnmous/product-ui";
import { PremiumCTA } from "@/components/ui/premium-cta";
import { IalmaTeam } from "@/components/autnmous/ialma-team";
import { PlatformHome } from "@/components/platform-marketing";
import { appActionLabel, appById, appDestination, type AutnmousAppId } from "@/lib/autnmous-apps";

function OfficeVisual() {
  const { locale } = useLocale(); const es = locale === "es";
  const [tasks, setTasks] = useState([es ? "Confirmar visita" : "Confirm site visit", es ? "Revisar cotización" : "Review estimate"]);
  return <div className="autnmous-product-screen office-screen"><header><span><i/>OFFICE · {es ? "CENTRO OPERATIVO" : "OPERATIONS"}</span><div><Search/><Plus/></div></header><div className="office-screen-grid"><aside><b>A</b>{["Overview","Customers","Projects","Tasks","Calendar"].map((item,index)=><button className={index===0?"active":""} key={item}>{item}</button>)}</aside><main><div className="screen-welcome"><span>{es ? "JUEVES · 9:42 AM" : "THURSDAY · 9:42 AM"}</span><h3>{es ? "La operación está bajo control." : "The operation is under control."}</h3></div><div className="screen-stats"><article><small>{es?"PROSPECTOS":"LEADS"}</small><b>18</b><em>+12%</em></article><article><small>{es?"PROYECTOS":"PROJECTS"}</small><b>07</b><em>ACTIVE</em></article><article><small>{es?"APROBACIONES":"APPROVALS"}</small><b>03</b><em>REVIEW</em></article></div><section className="screen-task-board"><header><b>{es?"TRABAJO PRIORITARIO":"PRIORITY WORK"}</b><button onClick={()=>setTasks([...tasks,es?"Nueva tarea":"New task"])}><Plus/>{es?"Agregar":"Add"}</button></header>{tasks.map((task,index)=><article key={`${task}-${index}`}><CircleDot/><span><b>{task}</b><small>{index%2?"Maya · 2:30 PM":"Alex · Today"}</small></span><MoreHorizontal/></article>)}</section></main><section className="screen-activity"><span>{es?"ACTIVIDAD EN VIVO":"LIVE ACTIVITY"}</span>{["Lead qualified","Estimate prepared","Customer updated"].map((item,index)=><article key={item}><i/><span><b>{item}</b><small>{index+2} min ago</small></span></article>)}</section></div></div>;
}

function SitesVisual() {
  const { locale }=useLocale(); const es=locale==="es"; const [tab,setTab]=useState(0);
  return <div className="autnmous-product-screen sites-screen"><header><span><i/>SITES & BOOKING · LIVE</span><div>{["HOME","SERVICES","BOOK"].map((item,index)=><button className={tab===index?"active":""} onClick={()=>setTab(index)} key={item}>{item}</button>)}</div></header><main><nav><b>{es?"TU EMPRESA":"YOUR COMPANY"}</b><span>{es?"Servicios · Trabajo · Contacto":"Services · Work · Contact"}</span></nav><div className="sites-preview-copy"><small>{es?"SERVICIO PROFESIONAL":"PROFESSIONAL SERVICE"}</small><h3>{tab===2?(es?"Agenda tu proyecto.":"Book your project."):tab===1?(es?"Trabajo claro. Resultados reales.":"Clear work. Real results."):(es?"Tu próximo proyecto empieza aquí.":"Your next project starts here.")}</h3><p>{es?"Una experiencia rápida para llamar, escribir o solicitar una cita.":"A fast experience to call, text, or request an appointment."}</p><button>{es?"Solicitar cotización":"Request an estimate"}<ArrowRight/></button></div><div className="sites-preview-card"><CalendarDays/><b>{es?"Próxima disponibilidad":"Next availability"}</b><span>Tuesday · 2:30 PM</span><i/></div></main></div>;
}

function IalmaVisual() {
  const { locale }=useLocale(); const es=locale==="es"; const [active,setActive]=useState(0);
  const prompts=es?["¿Qué requiere atención?","Resume los prospectos nuevos","Prepara el seguimiento"]:["What needs attention?","Summarize new leads","Prepare follow-up"];
  return <div className="autnmous-product-screen ialma-screen"><header><AlmaMark label="iALMA"/><span><i/>{es?"CONECTADA A OFFICE":"CONNECTED TO OFFICE"}</span></header><main><aside><small>{es?"PREGUNTAS SUGERIDAS":"SUGGESTED"}</small>{prompts.map((prompt,index)=><button className={active===index?"active":""} onClick={()=>setActive(index)} key={prompt}>{prompt}<ChevronRight/></button>)}</aside><section><span><Sparkles/>iALMA · {es?"RESPUESTA EXPLICABLE":"EXPLAINED RESPONSE"}</span><h3>{es?"Encontré tres decisiones que pueden desbloquear trabajo hoy.":"I found three decisions that can unblock work today."}</h3><article><b>01</b><span>{es?"Cotización lista para aprobación":"Estimate ready for approval"}</span><ShieldCheck/></article><article><b>02</b><span>{es?"Visita sin responsable asignado":"Site visit needs an owner"}</span><UsersRound/></article><article><b>03</b><span>{es?"Respuesta de cliente pendiente":"Customer response pending"}</span><MessageSquareText/></article><div><button>{es?"Preparar acciones":"Prepare actions"}</button><small>{es?"Nada se envía sin aprobación":"Nothing sends without approval"}</small></div></section></main></div>;
}

function NocturaiVisual() {
  const { locale }=useLocale(); const es=locale==="es"; const [qualified,setQualified]=useState(false);
  return <div className="autnmous-product-screen nocturai-screen"><header><span><i/>NOCTURAI · 11:48 PM</span><b>{es?"FUERA DE HORARIO":"AFTER HOURS"}</b></header><main><section><small>{es?"NUEVA CONSULTA":"NEW INQUIRY"}</small><h3>{es?"Necesito una cotización para remodelar mi cocina.":"I need an estimate for a kitchen remodel."}</h3><div><span>SMS</span><span>EN</span><span>{es?"ÁREA CONFIRMADA":"AREA MATCHED"}</span></div></section><aside><span><CircleDot/>{es?"FLUJO EN VIVO":"LIVE WORKFLOW"}</span>{[es?"Intención detectada":"Intent detected",es?"Detalles recopilados":"Details collected",es?"Horario ofrecido":"Schedule offered"].map((item,index)=><article key={item} className={qualified||index===0?"done":""}><Check/><span>{item}</span></article>)}<button onClick={()=>setQualified(true)}>{qualified?(es?"Prospecto listo":"Lead ready"):(es?"Ejecutar calificación":"Run qualification")}<ArrowRight/></button></aside></main></div>;
}

function VoynueVisual() {
  const { locale }=useLocale(); const es=locale==="es"; const [selected,setSelected]=useState(1);
  return <div className="autnmous-product-screen voynue-screen"><header><span><i/>VOYNUE · {es?"SEMANA DE EVENTOS":"EVENT WEEK"}</span><span>04 / 12</span></header><main><aside><small>{es?"CALENDARIO":"CALENDAR"}</small>{["12","13","14","15","16"].map((day,index)=><button className={selected===index?"active":""} onClick={()=>setSelected(index)} key={day}><span>{["MON","TUE","WED","THU","FRI"][index]}</span><b>{day}</b></button>)}</aside><section><span>{es?"EVENTO SELECCIONADO":"SELECTED EVENT"}</span><h3>{es?"Recepción · Jardín Norte":"Reception · North Garden"}</h3><div className="voynue-timeline"><article><Clock3/><span><b>2:00 PM</b><small>{es?"Acceso proveedores":"Vendor access"}</small></span></article><article><UsersRound/><span><b>4:30 PM</b><small>{es?"Llegada invitados":"Guest arrival"}</small></span></article><article><FileCheck2/><span><b>6:00 PM</b><small>{es?"Programa principal":"Main program"}</small></span></article></div></section><aside><small>{es?"EQUIPOS":"TEAMS"}</small><strong>06</strong><span>{es?"Todos confirmados":"All confirmed"}</span><i/></aside></main></div>;
}

function IndustryVisual({ id }: { id: "construction" | "real-estate" }) {
  const { locale }=useLocale(); const es=locale==="es";
  const construction=id==="construction";
  const stages=construction?(es?["Prospecto","Visita","Cotización","Proyecto"]:["Lead","Site visit","Estimate","Project"]):(es?["Consulta","Recorrido","Oferta","Cierre"]:["Inquiry","Showing","Offer","Close"]);
  return <div className={`autnmous-product-screen industry-screen industry-${id}`}><header><span><i/>{construction?"CONSTRUCTION":"REAL ESTATE"} · CONTROL</span><b>ENTERPRISE PILOT</b></header><main><div className="industry-pipeline">{stages.map((stage,index)=><article key={stage}><span>0{index+1}</span><b>{stage}</b><strong>{[14,8,5,2][index]}</strong><i/></article>)}</div><section><small>{es?"SEÑAL DE ALMA":"ALMA SIGNAL"}</small><h3>{construction?(es?"Dos cotizaciones pueden convertirse esta semana.":"Two estimates can convert this week."):(es?"Tres clientes necesitan seguimiento antes del viernes.":"Three clients need follow-up before Friday.")}</h3><div><span>{construction?(es?"Valor de propuestas":"Proposal value"):(es?"Pipeline activo":"Active pipeline")}</span><b>{construction?"$84,200":"$1.2M"}</b></div><button>{es?"Ver trabajo prioritario":"View priority work"}<ArrowRight/></button></section></main></div>;
}

function ProductVisual({ id }: { id: AutnmousAppId }) {
  if(id==="office") return <OfficeVisual/>;
  if(id==="sites") return <SitesVisual/>;
  if(id==="ialma") return <IalmaVisual/>;
  if(id==="nocturai") return <NocturaiVisual/>;
  if(id==="voynue") return <VoynueVisual/>;
  return <IndustryVisual id={id}/>;
}

export function AutnmousAppPage({ id }: { id: AutnmousAppId }) {
  const app=appById(id); const { locale }=useLocale(); const es=locale==="es";
  const destination=appDestination(app);
  const isSites=id==="sites";
  return <div className={`autnmous-detail detail-${id}`} style={{"--product-accent":app.accent} as React.CSSProperties}>
    <section className="autnmous-detail-hero autnmous-section"><div><ProductStatus status={app.status}/><span className="autnmous-kicker">{app.eyebrow[locale]}</span><h1>{app.headline[locale]}</h1><p>{app.description[locale]}</p><div>{isSites?<Link className="autnmous-primary-cta" href="/templates">{es?"Explorar diseños":"Explore designs"}<ArrowRight/></Link>:<PremiumCTA href={destination} className="autnmous-primary-cta">{appActionLabel(app,locale)}</PremiumCTA>}<Link className="autnmous-secondary-cta" href={isSites?"/pricing":"/apps"}>{isSites?(es?"Ver paquetes":"View packages"):(es?"Todos los productos":"All products")}<ArrowRight/></Link></div></div><ProductVisual id={id}/></section>
    {id==="ialma"&&<section className="autnmous-ialma-detail autnmous-section"><div className="autnmous-section-heading"><span>01 · iALMA {es?"ESPECIALISTAS":"SPECIALISTS"}</span><h2>{es?"Conoce la inteligencia detrás del trabajo.":"Meet the intelligence behind the work."}</h2><p>{es?"Elige un especialista para ver cómo ayuda, qué prepara y dónde conserva el control humano.":"Choose a specialist to see how it helps, what it prepares, and where human control stays in place."}</p></div><IalmaTeam/></section>}
    {isSites&&<section className="sites-existing-platform"><PlatformHome/></section>}
    <section className="autnmous-capabilities autnmous-section"><div className="autnmous-section-heading"><span>{id==="ialma"?"02":"01"} · {es?"CAPACIDADES":"CAPABILITIES"}</span><h2>{es?"Diseñado alrededor del resultado.":"Designed around the outcome."}</h2></div><div>{app.capabilities[locale].map((item,index)=><article key={item}><span>0{index+1}</span><Check/><h3>{item}</h3><p>{es?"Conectado al contexto compartido del ecosistema y visible para las personas correctas.":"Connected to shared ecosystem context and visible to the right people."}</p></article>)}</div></section>
    <section className="autnmous-outcomes autnmous-section"><div><span>02 · {es?"IMPACTO OPERATIVO":"OPERATING IMPACT"}</span><h2>{es?"Menos herramientas aisladas. Más claridad.":"Fewer disconnected tools. More clarity."}</h2></div><div>{app.outcomes[locale].map((item,index)=><article key={item}><b>{String(index+1).padStart(2,"0")}</b><span>{item}</span></article>)}</div></section>
    <section className="autnmous-detail-cta autnmous-section"><ProductIcon id={id} size={30}/><span>{app.name}</span><h2>{es?"Ve cómo encaja en tu operación.":"See how it fits your operation."}</h2><PremiumCTA href={destination} className="autnmous-primary-cta">{appActionLabel(app,locale)}</PremiumCTA></section>
  </div>;
}
