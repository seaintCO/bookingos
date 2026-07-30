import type { CSSProperties } from "react";
import { ArrowRight, CalendarCheck, Check, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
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
  const phone = site.business.phone?.trim();
  const smsPhone = phone?.replace(/[^\d+]/g, "");
  const email = site.business.email?.trim();
  const bookingHref = site.bookingEnabled ? `/b/${site.slug}` : "#inquiry-form";
  const contactActions = [
    phone ? { href: `tel:${smsPhone}`, icon: Phone, label: es ? "Llamar" : "Call", detail: phone } : null,
    phone ? { href: `sms:${smsPhone}`, icon: MessageSquare, label: es ? "Texto" : "Text", detail: es ? "Enviar mensaje" : "Send a message" } : null,
    { href: bookingHref, icon: CalendarCheck, label: es ? "Reservar" : "Book", detail: es ? "Enviar solicitud" : "Send a request" },
    email ? { href: `mailto:${email}`, icon: Mail, label: "Email", detail: email } : null,
  ].filter(Boolean) as Array<{ href: string; icon: typeof Phone; label: string; detail: string }>;

  return (
    <main className={`published-template tone-${template.tone}`} style={style}>
      {preview && <div className="site-preview-notice">{es ? "BORRADOR PRIVADO · NO PUBLICADO" : "PRIVATE DRAFT · NOT PUBLISHED"}</div>}
      <nav className="published-nav">
        <a href="#home"><b>{site.business.name}</b></a>
        <div><a href="#home">{es ? "Inicio" : "Home"}</a><a href="#services">{es ? "Servicios" : "Services"}</a><a href="#work">{es ? "Trabajo" : "Work"}</a><a href="#contact">{es ? "Contacto" : "Contact"}</a></div>
        <a className="published-cta" href={bookingHref}>{es ? "Reservar" : "Book"}<ArrowRight /></a>
      </nav>

      <header className="published-hero" id="home">
        <div className="published-hero-copy">
          <span>01 · {template.categoryName[site.locale]} · {site.business.serviceAreas?.[0] || (es ? "Tu área de servicio" : "Your service area")}</span>
          <h1>{site.business.description || template.headline[site.locale]}</h1>
          <p>{template.subheadline[site.locale]}</p>
          <div>
            <a className="published-cta" href={bookingHref}>{site.bookingEnabled ? template.cta[site.locale] : (es ? "Solicitar reserva" : "Request a booking")}<ArrowRight /></a>
            {phone && <a href={`tel:${smsPhone}`}><Phone />{phone}</a>}
          </div>
        </div>
        <aside aria-label={es ? "Señales de confianza" : "Trust signals"}>
          <span><b>01</b>{es ? "Optimizado para móvil" : "Mobile optimized"}</span>
          <span><b>02</b>{es ? "Inglés y español" : "English and Spanish"}</span>
          <span><b>03</b>{site.bookingEnabled ? (es ? "Reservas conectadas" : "Connected booking") : (es ? "Solicitudes directas" : "Direct inquiries")}</span>
        </aside>
      </header>

      <section className="published-services" id="services">
        <header><span>02</span><h2>{es ? "Lo que hacemos" : "What we do"}</h2></header>
        <div>{services.map((service, index) => <article key={service.id}><span>0{index + 1}</span><h3>{service.name}</h3><p>{service.description}</p><Check /></article>)}</div>
      </section>

      <section className="published-work" id="work">
        <header><span>03</span><h2>{es ? "Trabajo y confianza" : "Work and trust"}</h2><p>{es ? "Tus proyectos, historia y reputación se presentan juntos para que el cliente pueda decidir con confianza." : "Your projects, story, and reputation work together so customers can decide with confidence."}</p></header>
        <div>{[0, 1, 2].map((index) => {
          const project = site.projects?.[index];
          const image = project?.image || template.heroImage;
          return <article key={project?.id || index} style={{ backgroundImage: `linear-gradient(180deg,transparent,rgba(0,0,0,.72)),url("${image}")`, backgroundPosition: index === 0 ? template.heroPosition : `${42 + index * 18}% center` }}><span>{project?.title || (es ? `Proyecto 0${index + 1}` : `Project 0${index + 1}`)}</span></article>;
        })}</div>
      </section>

      <section className="published-contact" id="contact">
        <div>
          <span>04</span>
          <h2>{es ? "Llama, escribe o solicita una reserva." : "Call, text, or request a booking."}</h2>
          <p>{es ? "Elige la forma más fácil de comunicarte o completa el formulario. La empresa recibirá tus datos y cómo prefieres que te responda." : "Choose the easiest way to connect or complete the form. The business receives your details and preferred response method."}</p>
          <div className="published-contact-actions">
            {contactActions.map(({ href, icon: Icon, label, detail }) => <a href={href} key={label}><Icon /><span><b>{label}</b><small>{detail}</small></span><ArrowRight /></a>)}
          </div>
        </div>
        <TenantContactForm siteId={site.id} slug={site.slug} services={services.map(({ id, name }) => ({ id, name }))} locale={site.locale} bookingEnabled={Boolean(site.bookingEnabled)} />
      </section>

      <nav className="published-mobile-actions" aria-label={es ? "Acciones de contacto" : "Contact actions"}>
        {contactActions.map(({ href, icon: Icon, label }) => <a href={href} key={label}><Icon /><span>{label}</span></a>)}
      </nav>

      <footer className="published-footer">
        <b>{site.business.name}</b>
        <span>{site.business.address && <><MapPin />{site.business.address}</>}{email && <a href={`mailto:${email}`}>{email}</a>}</span>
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
