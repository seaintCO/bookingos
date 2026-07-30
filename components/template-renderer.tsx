import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { templateBySlug } from "@/lib/platform";
import { TenantContactForm } from "@/components/tenant-contact-form";

export type TenantSiteData = {
  id: string;
  slug: string;
  templateSlug: string;
  locale: "en" | "es";
  status: string;
  business: {
    name: string;
    description?: string | null;
    phone?: string | null;
    email?: string | null;
    whatsapp?: string | null;
    address?: string | null;
    primaryColor?: string | null;
    secondaryColor?: string | null;
    logoPath?: string | null;
    heroImage?: string | null;
    heroPosition?: string | null;
    serviceAreas?: string[];
  };
  services: Array<{ id: string; name: string; description?: string | null }>;
  projects?: Array<{ id: string; title: string; image?: string | null }>;
  testimonials?: Array<{ id: string; name: string; quote: string }>;
  bookingEnabled?: boolean;
};

export function TemplateRenderer({ site, preview = false }: { site: TenantSiteData; preview?: boolean }) {
  const template = templateBySlug(site.templateSlug) ?? templateBySlug("contractor-modern")!;
  const es = site.locale === "es";
  const style = {
    "--tenant-bg": template.background,
    "--tenant-accent": site.business.primaryColor || template.accent,
    "--tenant-secondary": site.business.secondaryColor || "#eaf2ee",
    "--tenant-hero": `url("${site.business.heroImage || template.heroImage}")`,
    "--tenant-hero-position": site.business.heroPosition || template.heroPosition,
  } as CSSProperties;
  const services = site.services.length ? site.services : [
    { id: "demo-1", name: es ? "Servicio principal" : "Primary service", description: es ? "Describe aquí lo que haces mejor." : "Describe what you do best here." },
    { id: "demo-2", name: es ? "Servicio adicional" : "Additional service", description: es ? "Explica el resultado para tu cliente." : "Explain the customer outcome." },
    { id: "demo-3", name: es ? "Consulta" : "Consultation", description: es ? "Invita a tu cliente a dar el siguiente paso." : "Invite your customer to take the next step." },
  ];

  return (
    <main className={`published-template tone-${template.tone}`} style={style}>
      {preview && <div className="site-preview-notice">{es ? "BORRADOR PRIVADO · NO PUBLICADO" : "PRIVATE DRAFT · NOT PUBLISHED"}</div>}
      <nav className="published-nav">
        <Link href="/"><b>{site.business.name}</b></Link>
        <div><a href="#services">{es ? "Servicios" : "Services"}</a><a href="#work">{es ? "Proyectos" : "Work"}</a><a href="#about">{es ? "Nosotros" : "About"}</a></div>
        <a className="published-cta" href="#contact">{site.bookingEnabled ? (es ? "Reservar" : "Book") : (es ? "Cotización" : "Estimate")}<ArrowRight /></a>
      </nav>

      <header className="published-hero">
        <div className="published-hero-copy">
          <span>{template.categoryName[site.locale]} · {site.business.serviceAreas?.[0] || (es ? "Tu área de servicio" : "Your service area")}</span>
          <h1>{site.business.description || template.headline[site.locale]}</h1>
          <p>{template.subheadline[site.locale]}</p>
          <div>
            <a className="published-cta" href="#contact">{site.bookingEnabled ? template.cta[site.locale] : (es ? "Solicitar cotización" : "Request an estimate")}<ArrowRight /></a>
            {site.business.phone && <a href={`tel:${site.business.phone}`}><Phone />{site.business.phone}</a>}
          </div>
        </div>
        <aside aria-label={es ? "Señales de confianza" : "Trust signals"}>
          <span><b>01</b>{es ? "Optimizado para móvil" : "Mobile optimized"}</span>
          <span><b>02</b>{es ? "Inglés y español" : "English and Spanish"}</span>
          <span><b>03</b>{site.bookingEnabled ? (es ? "Reservas conectadas" : "Connected booking") : (es ? "Solicitudes directas" : "Direct inquiries")}</span>
        </aside>
      </header>

      <section className="published-services" id="services">
        <header><span>01</span><h2>{es ? "Lo que hacemos" : "What we do"}</h2></header>
        <div>{services.map((service, index) => <article key={service.id}><span>0{index + 1}</span><h3>{service.name}</h3><p>{service.description}</p><Check /></article>)}</div>
      </section>

      <section className="published-work" id="work">
        <header><span>02</span><h2>{es ? "Trabajo seleccionado" : "Selected work"}</h2><p>{es ? "Reemplaza estas imágenes con tus proyectos durante la preparación." : "Replace these images with your projects during preparation."}</p></header>
        <div>{[0, 1, 2].map((index) => {
          const project = site.projects?.[index];
          const image = project?.image || template.heroImage;
          return <article key={project?.id || index} style={{ backgroundImage: `linear-gradient(180deg,transparent,rgba(0,0,0,.72)),url("${image}")`, backgroundPosition: index === 0 ? template.heroPosition : `${42 + index * 18}% center` }}><span>{project?.title || (es ? `Proyecto 0${index + 1}` : `Project 0${index + 1}`)}</span></article>;
        })}</div>
      </section>

      <section className="published-about" id="about">
        <span>03</span>
        <div><h2>{es ? "Creado alrededor de tu reputación." : "Built around your reputation."}</h2><p>{es ? "Tu historia, credenciales, proceso y testimonios viven aquí—presentados con claridad y confianza." : "Your story, credentials, process, and testimonials live here—presented with clarity and trust."}</p></div>
        <div className="published-facts"><span><b>EN / ES</b><small>{es ? "Experiencia bilingüe" : "Bilingual experience"}</small></span><span><b>SSL</b><small>{es ? "Sitio protegido" : "Secure website"}</small></span><span><b>SEAINT</b><small>{es ? "Mantenimiento incluido" : "Maintenance included"}</small></span></div>
      </section>

      <section className="published-contact" id="contact">
        <div><span>04</span><h2>{site.bookingEnabled ? (es ? "Elige el siguiente paso." : "Choose the next step.") : (es ? "Cuéntanos sobre tu proyecto." : "Tell us about your project.")}</h2><p>{es ? "Este formulario se conecta con el registro seguro de tu empresa." : "This form connects to your company’s secure record."}</p></div>
        <TenantContactForm siteId={site.id} slug={site.slug} services={services.map(({ id, name }) => ({ id, name }))} locale={site.locale} bookingEnabled={Boolean(site.bookingEnabled)} />
      </section>

      <footer className="published-footer">
        <b>{site.business.name}</b>
        <span>{site.business.address && <><MapPin />{site.business.address}</>}{site.business.email}</span>
        <small>{es ? "Sitio impulsado por Booking OS de SEAINT." : "Website powered by Booking OS by SEAINT."}</small>
      </footer>
    </main>
  );
}

export const demoTenantSite: TenantSiteData = {
  id: "00000000-0000-0000-0000-000000000001",
  slug: "demo",
  templateSlug: "contractor-modern",
  locale: "en",
  status: "published",
  business: {
    name: "Your Company",
    description: "Built for the work your customers trust you to deliver.",
    phone: "(615) 555-0142",
    email: "hello@yourcompany.com",
    serviceAreas: ["Middle Tennessee"],
  },
  services: [],
  bookingEnabled: true,
};
