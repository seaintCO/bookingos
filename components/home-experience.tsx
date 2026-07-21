"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, Camera, Check, Globe2, Smartphone } from "lucide-react";
import { HeroSystem } from "@/components/hero-system";
import { marketingProducts, packages } from "@/lib/site-data";
import { homeWorkflow } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";
import { BookingLink, PremiumCTA } from "@/components/ui/premium-cta";
import { ExpansionSection } from "@/components/office-platform";

const workflowIcons = [Smartphone, Camera, CalendarCheck] as const;

export function HomeExperience() {
  const {dictionary,locale}=useLocale(); const t=dictionary.home; const es=locale==="es";
  const dashboardRef=useRef<HTMLDivElement>(null);
  const focusDemo=()=>{dashboardRef.current?.scrollIntoView({behavior:"smooth",block:"center"});dashboardRef.current?.focus({preventScroll:true});};
  return <div className="os-home">
    <section className="hero hero-simplified section-shell">
      <div className="hero-glow"/><div className="hero-grid"/><div className="scan-line"/>
      <div className="hero-copy">
        <h1>{t.heroHeadline}</h1>
        <p>{t.heroSubheadline}</p>
        <div className="hero-actions"><BookingLink ariaLabel={t.heroCta}>{t.heroCta}</BookingLink><button className="hero-demo-link" onClick={focusDemo}>{t.heroDemo} <ArrowRight size={15}/></button></div>
      </div>
      <div className="hero-dashboard-focus" ref={dashboardRef} tabIndex={-1}><HeroSystem/></div>
    </section>

    <section id="product" className="section-shell how-simple">
      <SectionHeading eyebrow={t.how} title={t.flowTitle} body={t.flowBody}/>
      <div className="how-simple-grid">{homeWorkflow[locale].map(({title,body},index)=>{const Icon=workflowIcons[index];return <article key={title}><span>0{index+1}</span><div><Icon size={21}/></div><h3>{title}</h3><p>{body}</p></article>})}</div>
    </section>

    <ExpansionSection/>

    <section id="demos" className="sandbox-showcase">
      <div className="section-shell"><SectionHeading eyebrow={t.live} title={t.liveTitle} body={t.liveBody} light/>
        <div className="sandbox-panels"><SandboxCard es={es} number="01" title="Booking Page" copy={es?"Selecciona un servicio, agrega detalles y fotos, elige un horario y revisa la notificación.":"Select a service, add project details and photos, choose an estimate time, and inspect the contractor notification."} href="/sandbox/booking-page" compact/><SandboxCard es={es} number="02" title={es?"Sitio web empresarial":"Business Website"} copy={es?"Explora un sitio completo con servicios, proyectos, historia, acciones sociales y reservas integradas.":"Explore a complete contractor website with services, projects, company story, social actions, and booking embedded throughout."} href="/sandbox/business-website"/></div>
      </div>
    </section>

    <Pricing es={es}/>

    <section className="section-shell stories-section"><div className="stories-panel"><div><span className="eyebrow"><i/> {t.stories}</span><h2>{t.storiesTitle}</h2><p>{t.storiesBody}</p></div><div className="story-status"><span className="signal-dot"/><b>{t.reviewReady}</b><small>{t.awaiting}</small></div></div></section>

    <section className="section-shell marketplace-section"><div className="market-heading"><div><span className="eyebrow">Booking OS marketplace</span><h2>{es?"Lleva un solo sistema a cada punto de contacto.":"Carry one system across every customer touchpoint."}</h2><p>{es?"Marca, impresos, vehículos y materiales QR que devuelven la atención a la misma experiencia de reserva.":"Brand, print, vehicle, and QR materials built to route attention back into the same booking experience."}</p></div><Link href="/marketing">{es?"Explorar marketplace":"Explore marketplace"} <ArrowUpRight size={17}/></Link></div><div className="product-grid">{marketingProducts.slice(0,4).map(p=><Link href={`/marketing/${p.slug}`} className="product-card" key={p.slug}><div className="product-art"><span>{p.tag}</span><i/><i/></div><b>{p.name}</b><small>{p.price}</small></Link>)}</div></section>

    <section className="enterprise-band"><div className="section-shell"><div><span className="eyebrow">{es?"Infraestructura Enterprise":"Enterprise infrastructure"}</span><h2>{es?"Varias ubicaciones. Un solo estándar operativo.":"Multiple locations. One operating standard."}</h2><p>{es?"Distribución personalizada, calendarios, equipos, recepción con IA e integraciones para contratistas a escala.":"Custom lead routing, calendars, teams, AI reception, and workflow integrations for contractors operating at scale."}</p></div><div className="enterprise-orbit"><Globe2/><i/><i/></div><Link className="button button-light" href="/enterprise">{es?"Explorar Enterprise":"Explore enterprise"} <ArrowRight size={16}/></Link></div></section>

    <section className="final-cta"><div className="final-grid"/><span className="eyebrow">{t.final}</span><h2>{t.finalTitle}</h2><p>{t.finalBody}</p><div><PremiumCTA href="/checkout/booking-page">{t.launch}</PremiumCTA><BookingLink ariaLabel={t.consult}>{t.consult}</BookingLink></div><small>$500 setup + $20/month. {es?'Actualiza cuando quieras.':'Upgrade anytime.'}</small></section>
  </div>;
}

function SectionHeading({eyebrow,title,body,light=false}:{eyebrow:string;title:string;body:string;light?:boolean}){return <div className={`section-heading ${light?'light':''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{body}</p></div>}

function SandboxCard({number,title,copy,href,compact=false,es}:{number:string;title:string;copy:string;href:string;compact?:boolean;es:boolean}){return <Link className="sandbox-card" href={href}><div className={`sandbox-visual ${compact?'compact':''}`}><span className="window-dots"><i/><i/><i/></span><div className="sandbox-nav">YOUR COMPANY <small>EN / ES</small></div><div className="sandbox-screen"><span>{es?'VISTA EN VIVO':'LIVE PREVIEW'} {number}</span><b>{compact?(es?'Solicitar una cotización':'Request an estimate'):(es?'Creado para tu forma de trabajar.':'Built for the way you work.')}</b><i/><i/><span className="sandbox-faux-button">{es?'Abrir sistema':'Open system'}</span></div></div><div className="sandbox-copy"><span className="tech-label">{es?'ENTORNO':'ENVIRONMENT'} {number}</span><h3>{title}</h3><p>{copy}</p><b>{es?'Entrar al sandbox':'Enter live sandbox'} <ArrowUpRight size={15}/></b></div></Link>}

function Pricing({es}:{es:boolean}){return <section id="packages" className="pricing-section"><div className="section-shell"><SectionHeading eyebrow={es?'Infraestructura transparente':'Transparent infrastructure'} title={es?'Comienza enfocado. Actualiza sin pagar dos veces.':'Start focused. Upgrade without paying twice.'} body={es?'Tu inversión inicial de $500 en Booking Page se acredita al actualizar al Sistema Empresarial.':'Your original $500 Booking Page setup investment applies to the Business System upgrade.'} light/><div className="package-layout"><PackageCard item={packages.booking} es={es}/><PackageCard item={packages.business} featured es={es}/><article className="package-card enterprise-card"><span className="tech-label">{es?'Operaciones personalizadas':'Custom operations'}</span><h3>Enterprise</h3><div className="price"><b>{es?'Precio personalizado':'Custom pricing'}</b></div><p>{es?'Diseñado según tu operación.':'Built around your operation.'}</p><ul>{(es?['Varios equipos y calendarios','Recepcionista con IA','Distribución de prospectos','Integraciones personalizadas','Implementación prioritaria']:['Multiple teams and calendars','AI receptionist','Lead routing','Custom integrations','Priority implementation']).map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul><BookingLink ariaLabel={es?'Agendar una consulta empresarial':'Book an enterprise consultation'}>{es?'Agendar una consulta empresarial':'Book an enterprise consultation'}</BookingLink></article></div></div></section>}

function PackageCard({item,featured=false,es=false}:{item:typeof packages.booking;featured?:boolean;es?:boolean}){
 const p=es?(item.slug==="booking-page"?{...item,eyebrow:"Captación esencial de prospectos",summary:"Un destino móvil y enfocado que convierte redes sociales y recomendaciones en solicitudes calificadas de cotización.",features:["Página móvil con tu marca","Hasta seis servicios y áreas de servicio","Portafolio de proyectos y enlaces sociales","Cuestionario con carga de fotos","Agenda de citas","Confirmaciones y alertas por email"]}:{...item,eyebrow:"Infraestructura digital completa",name:"Sistema Empresarial",summary:"Una presencia empresarial bilingüe con sitio premium, reservas, base de búsqueda local y configuración de Google.",features:["Todo lo incluido en Booking Page","Dominio personalizado y hasta cinco páginas","Experiencia completa en inglés y español","Servicios y galerías ampliados","Integración de reseñas de Google","Base de SEO local"]}):item;
 return <article className={`package-card ${featured?'featured':''}`}><span className="tech-label">{p.eyebrow}</span>{featured&&<em>{es?'Más seleccionado':'Most selected'}</em>}<h3>{p.name}</h3><div className="price"><b>{p.setup}</b><span>{es?'instalación':'setup'} · {p.monthly}</span></div>{featured&&<div className="credit">{es?'Los dueños de Booking Page pagan solo los $1,000 restantes.':'Booking Page owners pay only the remaining $1,000 setup difference.'}</div>}<p>{p.summary}</p><ul>{p.features.slice(0,6).map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul><Link className={`button ${featured?'button-light':'button-outline'}`} href={`/packages/${p.slug}`}>{es?'Ver paquete completo':'View full package'} <ArrowRight size={16}/></Link></article>
}
