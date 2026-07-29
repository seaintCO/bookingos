"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Headphones,
  LayoutTemplate,
  LockKeyhole,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  TicketCheck,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import {
  platformPlans,
  templateCatalog,
  templateBySlug,
  type PlanKey,
  type PlatformLocale,
  type TemplateCategory,
  type TemplateDefinition,
} from "@/lib/platform";
import { BookingLink } from "@/components/ui/premium-cta";

function money(value: number | null, locale: PlatformLocale) {
  if (value === null) return locale === "es" ? "Precio personalizado" : "Custom pricing";
  return new Intl.NumberFormat(locale === "es" ? "es-US" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function PlatformHome() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const highlights = templateCatalog.slice(0, 6);
  const template = highlights[active];

  return (
    <div className="platform-home">
      <section className="platform-sales-hero section-shell">
        <div className="platform-sales-copy">
          <span className="eyebrow">{es ? "SITIOS TERMINADOS · SISTEMAS QUE RESERVAN" : "FINISHED WEBSITES · SYSTEMS THAT BOOK"}</span>
          <h1>{es ? "Tu sitio debería conseguir el trabajo." : "Your website should win the job."}</h1>
          <p>
            {es
              ? "Elige un diseño, agrega tu información y deja que SEAINT maneje la tecnología. Sitios profesionales desde $99 o una plataforma de reservas completa desde $999."
              : "Choose a design, add your information, and let SEAINT handle the technology. Professional websites from $99 or a complete booking platform from $999."}
          </p>
          <div className="platform-sales-actions">
            <Link className="button" href="/start">{es ? "Crear mi sitio" : "Start my website"}<ArrowRight /></Link>
            <Link className="button button-ghost" href="/templates">{es ? "Explorar diseños" : "Explore designs"}<LayoutTemplate /></Link>
          </div>
          <div className="platform-trust-line">
            <span><ShieldCheck />{es ? "Hosting y SSL incluidos" : "Hosting and SSL included"}</span>
            <span><Globe2 />EN / ES</span>
            <span><Headphones />{es ? "Soporte humano" : "Human support"}</span>
          </div>
        </div>

        <div className="platform-template-console" style={{ "--preview-bg": template.background, "--preview-accent": template.accent } as React.CSSProperties}>
          <header>
            <span><i />SEAINT DESIGN COLLECTION</span>
            <small>{String(active + 1).padStart(2, "0")} / {String(highlights.length).padStart(2, "0")}</small>
          </header>
          <div className={`template-miniature tone-${template.tone}`}>
            <nav><b>{es ? "TU EMPRESA" : "YOUR COMPANY"}</b><span>{es ? "Servicios · Proyectos · Contacto" : "Services · Projects · Contact"}</span></nav>
            <main>
              <small>{template.categoryName[locale]}</small>
              <h2>{es ? "Trabajo excelente. Presentado profesionalmente." : "Excellent work. Presented professionally."}</h2>
              <button>{es ? "Solicitar cotización" : "Request an estimate"}</button>
            </main>
            <div><i /><i /><i /></div>
          </div>
          <footer>
            <button aria-label={es ? "Diseño anterior" : "Previous design"} onClick={() => setActive((active - 1 + highlights.length) % highlights.length)}><ChevronLeft /></button>
            <span><b>{template.name[locale]}</b><small>{template.categoryName[locale]}</small></span>
            <button aria-label={es ? "Siguiente diseño" : "Next design"} onClick={() => setActive((active + 1) % highlights.length)}><ChevronRight /></button>
          </footer>
        </div>
      </section>

      <section className="platform-value section-shell">
        <div className="section-heading">
          <span className="eyebrow">{es ? "SIN CONSTRUCTORES COMPLICADOS" : "NO COMPLICATED BUILDERS"}</span>
          <h2>{es ? "Wix te da herramientas. SEAINT te da el sitio terminado." : "Wix gives you tools. SEAINT gives you the finished website."}</h2>
        </div>
        <div className="platform-value-grid">
          {[
            [MonitorSmartphone, es ? "Elige tu dirección" : "Choose your direction", es ? "Quince diseños profesionales creados para negocios de servicios." : "Fifteen professional directions created for service businesses."],
            [Sparkles, es ? "Lo personalizamos" : "We personalize it", es ? "Tu marca, servicios, fotos, información y contenido bilingüe." : "Your brand, services, photos, information, and bilingual content."],
            [CalendarCheck, es ? "Convierte visitantes" : "Convert visitors", es ? "Captura solicitudes o agrega reservas, disponibilidad y operaciones." : "Capture requests or add booking, availability, and operations."],
            [TicketCheck, es ? "Nosotros lo mantenemos" : "We maintain it", es ? "Solicita correcciones sin aprender diseño ni tocar código." : "Request corrections without learning design or touching code."],
          ].map(([Icon, title, body], index) => {
            const ValueIcon = Icon as typeof MonitorSmartphone;
            return <article key={String(title)}><span>0{index + 1}</span><ValueIcon /><h3>{String(title)}</h3><p>{String(body)}</p></article>;
          })}
        </div>
      </section>

      <PricingExperience compact />
    </div>
  );
}

export function PricingExperience({ compact = false }: { compact?: boolean }) {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className={`platform-pricing ${compact ? "compact" : ""}`}>
      <div className="section-shell">
        <div className="section-heading">
          <span className="eyebrow">{es ? "ELIGE TU SISTEMA" : "CHOOSE YOUR SYSTEM"}</span>
          <h1>{compact ? (es ? "Comienza terminado. Expande cuando lo necesites." : "Start finished. Expand when you need it.") : (es ? "Un sitio profesional. Una plataforma cuando estés listo." : "A professional website. A platform when you are ready.")}</h1>
          <p>{es ? "Precios claros para sitios listos y reservas. Proyectos empresariales se cotizan después de conocer el alcance." : "Clear pricing for ready websites and booking. Enterprise projects are scoped after qualification."}</p>
        </div>
        <div className="platform-pricing-grid">
          {(Object.keys(platformPlans) as PlanKey[]).map((key, index) => {
            const plan = platformPlans[key];
            const custom = plan.setup === null;
            return (
              <article key={key} className={key === "booking-platform" ? "featured" : ""}>
                <span className="demo-label">0{index + 1}</span>
                <h2>{plan.name[locale]}</h2>
                <p>{plan.summary[locale]}</p>
                <strong>{custom ? money(null, locale) : <>{money(plan.setup, locale)} <small>{es ? "instalación" : "setup"}</small></>}</strong>
                {!custom && <b>{money(plan.monthly, locale)}/{es ? "mes" : "month"}</b>}
                <ul>{plan.features[locale].map((feature) => <li key={feature}><Check />{feature}</li>)}</ul>
                {custom
                  ? <BookingLink ariaLabel={es ? "Solicitar cotización personalizada" : "Request a custom quote"}>{es ? "Solicitar cotización" : "Request a custom quote"}</BookingLink>
                  : <Link className="button" href={`/start?plan=${key}`}>{es ? "Elegir este sistema" : "Choose this system"}<ArrowRight /></Link>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TemplateGallery({ initialCategory }: { initialCategory?: TemplateCategory }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const categories: Array<TemplateCategory | "all"> = ["all", "contractor", "beauty", "restaurant", "professional", "portfolio"];
  const [category, setCategory] = useState<TemplateCategory | "all">(initialCategory ?? "all");
  const filtered = useMemo(() => category === "all" ? templateCatalog : templateCatalog.filter((item) => item.category === category), [category]);

  return (
    <section className="template-gallery section-shell">
      <div className="section-heading">
        <span className="eyebrow">{es ? "COLECCIÓN PROFESIONAL" : "PROFESSIONAL COLLECTION"}</span>
        <h1>{es ? "Elige una dirección. Nosotros terminamos el sitio." : "Choose a direction. We finish the website."}</h1>
        <p>{es ? "Cada variación tiene composición, tipografía y experiencia propia—no es solo otro color." : "Every variation has its own composition, typography, and experience—not merely another color."}</p>
      </div>
      <nav className="template-filters" aria-label={es ? "Categorías de diseños" : "Template categories"}>
        {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item === "all" ? (es ? "Todos" : "All") : templateCatalog.find((entry) => entry.category === item)?.categoryName[locale]}</button>)}
      </nav>
      <div className="template-gallery-grid">
        {filtered.map((template) => <TemplateCard key={template.slug} template={template} locale={locale} />)}
      </div>
    </section>
  );
}

function TemplateCard({ template, locale }: { template: TemplateDefinition; locale: PlatformLocale }) {
  const es = locale === "es";
  return (
    <article className="template-card" style={{ "--preview-bg": template.background, "--preview-accent": template.accent } as React.CSSProperties}>
      <div className={`template-card-preview tone-${template.tone}`}>
        <header><b>{es ? "TU EMPRESA" : "YOUR COMPANY"}</b><i /></header>
        <main><small>{template.categoryName[locale]}</small><h3>{es ? "Creado para convertir atención en acción." : "Built to turn attention into action."}</h3><span>{es ? "Ver servicios" : "View services"}</span></main>
        <footer><i /><i /><i /></footer>
      </div>
      <div><span><b>{template.name[locale]}</b><small>{template.categoryName[locale]}</small></span><Link href={`/templates/${template.category}/${template.tone}`}>{es ? "Vista previa" : "Preview"}<ArrowRight /></Link></div>
    </article>
  );
}

export function TemplateDetail({ template }: { template: TemplateDefinition }) {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="template-detail" style={{ "--preview-bg": template.background, "--preview-accent": template.accent } as React.CSSProperties}>
      <div className="template-detail-bar section-shell">
        <span><small>{template.categoryName[locale]}</small><b>{template.name[locale]}</b></span>
        <div><Link href="/templates">{es ? "Todos los diseños" : "All designs"}</Link><Link className="button" href={`/start?template=${template.slug}`}>{es ? "Usar este diseño" : "Use this design"}<ArrowRight /></Link></div>
      </div>
      <div className={`template-full-preview tone-${template.tone}`}>
        <nav><b>{es ? "TU EMPRESA" : "YOUR COMPANY"}</b><span>{es ? "Inicio · Servicios · Proyectos · Nosotros" : "Home · Services · Projects · About"}</span><button>{es ? "Cotización" : "Estimate"}</button></nav>
        <header>
          <small>{template.categoryName[locale]} · {template.name[locale]}</small>
          <h1>{es ? "Tu trabajo merece una presencia que se sienta profesional." : "Your work deserves a presence that feels professional."}</h1>
          <p>{es ? "Servicios claros, proyectos reales y una acción sencilla para tu próximo cliente." : "Clear services, real projects, and one simple action for your next customer."}</p>
          <button>{es ? "Solicitar información" : "Request information"}</button>
        </header>
        <section><article /><article /><article /></section>
      </div>
    </section>
  );
}

export function StartExperience({ initialPlan = "ready-website", initialTemplate }: { initialPlan?: Exclude<PlanKey, "enterprise">; initialTemplate?: string }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const [step, setStep] = useState(0);
  const startingTemplate = templateBySlug(initialTemplate ?? "") ?? templateCatalog[0];
  const [plan, setPlan] = useState<Exclude<PlanKey, "enterprise">>(initialPlan);
  const [category, setCategory] = useState<TemplateCategory>(startingTemplate.category);
  const [template, setTemplate] = useState(startingTemplate.slug);
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [services, setServices] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#17ad77");
  const [secondaryColor, setSecondaryColor] = useState("#071013");
  const [logoName, setLogoName] = useState("");
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const steps = es ? ["Sistema", "Industria", "Diseño", "Negocio", "Marca", "Revisión"] : ["System", "Industry", "Design", "Business", "Brand", "Review"];

  const submit = async () => {
    const response = await fetch("/api/platform/intakes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ plan, category, template, business, email, phone, services: services.split(",").map((item) => item.trim()).filter(Boolean), primaryColor, secondaryColor, logoName, photoNames, locale, website: "" }),
    });
    if (response.ok) {
      const result = await response.json() as { id?: string; demo?: boolean };
      if (result.id) {
        window.location.assign(`/checkout/${plan}?intakeId=${encodeURIComponent(result.id)}`);
      } else {
        setSubmitted(true);
      }
    }
  };

  if (submitted) return <section className="platform-success section-shell"><ShieldCheck /><span className="eyebrow">{es ? "SOLICITUD RECIBIDA" : "INTAKE RECEIVED"}</span><h1>{es ? "Tu borrador ya tiene dirección." : "Your draft has a direction."}</h1><p>{es ? "SEAINT revisará tu información antes de publicar. Nada se lanza automáticamente sin revisión." : "SEAINT will review your information before publishing. Nothing launches automatically without review."}</p><Link className="button" href="/">{es ? "Volver al inicio" : "Return home"}<ArrowRight /></Link></section>;

  return (
    <section className="start-experience section-shell">
      <div className="section-heading"><span className="eyebrow">{es ? "COMIENZA TU SITIO" : "START YOUR WEBSITE"}</span><h1>{es ? "Tu dirección, contenido y sistema en un solo flujo." : "Your direction, content, and system in one flow."}</h1></div>
      <ol className="start-progress">{steps.map((label, index) => <li className={index <= step ? "active" : ""} key={label}><i>{index + 1}</i>{label}</li>)}</ol>
      <div className="start-panel">
        {step === 0 && <div className="start-options">{(["ready-website", "booking-platform"] as const).map((key) => <button className={plan === key ? "active" : ""} onClick={() => setPlan(key)} key={key}><b>{platformPlans[key].name[locale]}</b><span>{money(platformPlans[key].setup, locale)} + {money(platformPlans[key].monthly, locale)}/{es ? "mes" : "mo"}</span><p>{platformPlans[key].summary[locale]}</p></button>)}</div>}
        {step === 1 && <div className="start-options categories">{(["contractor", "beauty", "restaurant", "professional", "portfolio"] as TemplateCategory[]).map((key) => <button className={category === key ? "active" : ""} onClick={() => { setCategory(key); setTemplate(templateCatalog.find((item) => item.category === key)!.slug); }} key={key}><b>{templateCatalog.find((item) => item.category === key)!.categoryName[locale]}</b><span>{templateCatalog.filter((item) => item.category === key).length} {es ? "direcciones" : "directions"}</span></button>)}</div>}
        {step === 2 && <div className="start-template-options">{templateCatalog.filter((item) => item.category === category).map((item) => <button key={item.slug} className={template === item.slug ? "active" : ""} onClick={() => setTemplate(item.slug)} style={{ "--preview-bg": item.background, "--preview-accent": item.accent } as React.CSSProperties}><i /><b>{item.name[locale]}</b></button>)}</div>}
        {step === 3 && <div className="start-fields"><label>{es ? "Nombre del negocio" : "Business name"}<input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder={es ? "Tu empresa" : "Your Company"} /></label><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="owner@company.com" /></label><label>{es ? "Teléfono" : "Phone"}<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="(615) 555-0142" /></label><label>{es ? "Servicios (separados por coma)" : "Services (comma separated)"}<textarea value={services} onChange={(event) => setServices(event.target.value)} placeholder={es ? "Remodelación, pintura, techos" : "Remodeling, painting, roofing"} /></label><p><LockKeyhole />{es ? "Tu borrador será privado hasta que SEAINT lo revise y publique." : "Your draft stays private until SEAINT reviews and publishes it."}</p></div>}
        {step === 4 && <div className="start-brand-layout"><div className="start-fields"><label>{es ? "Color principal" : "Primary color"}<span className="color-input"><input type="color" value={primaryColor} onChange={(event) => setPrimaryColor(event.target.value)} /><input value={primaryColor} onChange={(event) => setPrimaryColor(event.target.value)} /></span></label><label>{es ? "Color secundario" : "Secondary color"}<span className="color-input"><input type="color" value={secondaryColor} onChange={(event) => setSecondaryColor(event.target.value)} /><input value={secondaryColor} onChange={(event) => setSecondaryColor(event.target.value)} /></span></label><label>Logo<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(event) => setLogoName(event.target.files?.[0]?.name || "")} /><small>{logoName || (es ? "PNG, JPG, WEBP o SVG" : "PNG, JPG, WEBP, or SVG")}</small></label><label>{es ? "Fotos de proyectos" : "Project photos"}<input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={(event) => setPhotoNames(Array.from(event.target.files ?? []).slice(0, 15).map((file) => file.name))} /><small>{photoNames.length ? `${photoNames.length} ${es ? "seleccionadas" : "selected"}` : (es ? "Hasta 15 imágenes" : "Up to 15 images")}</small></label></div><div className="start-personal-preview" style={{ "--preview-bg": secondaryColor, "--preview-accent": primaryColor } as React.CSSProperties}><small>{templateCatalog.find((item) => item.slug === template)?.name[locale]}</small><b>{business || (es ? "TU EMPRESA" : "YOUR COMPANY")}</b><h3>{es ? "Trabajo profesional. Una experiencia simple." : "Professional work. A simple experience."}</h3><button>{plan === "booking-platform" ? (es ? "Reservar" : "Book") : (es ? "Cotización" : "Estimate")}</button><span>{services.split(",").filter(Boolean).slice(0, 3).join(" · ") || (es ? "Tus servicios aparecerán aquí" : "Your services appear here")}</span></div></div>}
        {step === 5 && <div className="start-review"><span><small>{es ? "Sistema" : "System"}</small><b>{platformPlans[plan].name[locale]}</b></span><span><small>{es ? "Diseño" : "Design"}</small><b>{templateCatalog.find((item) => item.slug === template)?.name[locale]}</b></span><span><small>{es ? "Negocio" : "Business"}</small><b>{business || "—"}</b></span><span><small>{es ? "Contenido" : "Content"}</small><b>{services.split(",").filter(Boolean).length} {es ? "servicios" : "services"} · {photoNames.length} {es ? "fotos" : "photos"}</b></span></div>}
        <div className="start-actions">
          <button className="button button-ghost" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}><ChevronLeft />{es ? "Atrás" : "Back"}</button>
          {step < 5
            ? <button className="button" disabled={(step === 3 && (!business.trim() || !email.includes("@") || phone.trim().length < 7 || !services.trim()))} onClick={() => setStep(Math.min(5, step + 1))}>{es ? "Continuar" : "Continue"}<ArrowRight /></button>
            : <button className="button" onClick={submit}>{es ? "Crear solicitud" : "Create intake"}<ArrowRight /></button>}
        </div>
      </div>
    </section>
  );
}
