"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe2,
  Headphones,
  ImageIcon,
  LayoutTemplate,
  LockKeyhole,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TicketCheck,
  Upload,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { PackageFinder } from "@/components/package-finder";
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
import { validateIntakeInput } from "@/lib/intake-validation";
import { IntakeSubmissionError, submitWebsiteIntake } from "@/lib/intake-client";

function money(value: number | null, locale: PlatformLocale) {
  if (value === null) return locale === "es" ? "Precio personalizado" : "Custom pricing";
  return new Intl.NumberFormat(locale === "es" ? "es-US" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function TemplateVisual({
  template,
  locale,
  mode = "card",
  business,
  heroImage,
  accent,
}: {
  template: TemplateDefinition;
  locale: PlatformLocale;
  mode?: "card" | "console" | "full" | "builder";
  business?: string;
  heroImage?: string;
  accent?: string;
}) {
  const es = locale === "es";
  const style = {
    "--preview-bg": template.background,
    "--preview-accent": accent || template.accent,
    "--preview-image": `url("${heroImage || template.heroImage}")`,
    "--preview-position": template.heroPosition,
  } as React.CSSProperties;
  return (
    <div className={`template-visual template-visual-${mode} tone-${template.tone}`} style={style}>
      <div className="template-visual-image" />
      <div className="template-visual-shade" />
      <nav>
        <b>{business || (es ? "TU EMPRESA" : "YOUR COMPANY")}</b>
        <span>{es ? "Inicio · Servicios · Trabajo · Contacto" : "Home · Services · Work · Contact"}</span>
      </nav>
      <main>
        <small>{template.categoryName[locale]} · {template.name[locale]}</small>
        <h2>{template.headline[locale]}</h2>
        {mode !== "card" && <p>{template.subheadline[locale]}</p>}
        <span className="template-visual-cta">{template.cta[locale]}<ArrowRight /></span>
      </main>
      <footer>
        <span><b>01</b>{es ? "Inicio" : "Home"}</span>
        <span><b>02</b>{es ? "Servicios" : "Services"}</span>
        <span><b>03</b>{es ? "Trabajo" : "Work"}</span>
        <span><b>04</b>{es ? "Contacto y reserva" : "Contact and booking"}</span>
      </footer>
    </div>
  );
}

export function PlatformHome() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const highlights = templateCatalog;
  const template = highlights[active];

  return (
    <div className="platform-home">
      <section className="platform-sales-hero section-shell">
        <div className="platform-sales-copy">
          <span className="eyebrow">{es ? "TU NEGOCIO EN LÍNEA DESDE $99" : "YOUR BUSINESS ONLINE FROM $99"}</span>
          <h1>{es ? "Tu sitio debería conseguir el trabajo." : "Your website should win the job."}</h1>
          <p>
            {es
              ? "Recibe un sitio terminado de cuatro secciones con tu marca, servicios, trabajo, formulario de reserva y botones para llamar, enviar texto y email. $99 de instalación y $20 al mes por hosting, SSL, mantenimiento y soporte."
              : "Receive a finished four-section website with your brand, services, work, booking-request form, and call, text, and email buttons. $99 setup and $20/month for hosting, SSL, maintenance, and support."}
          </p>
          <div className="platform-starter-offer">
            <strong>$99</strong>
            <span><b>{es ? "PAGO DE INSTALACIÓN" : "ONE-TIME SETUP"}</b><small>{es ? "Luego $20/mes · Sin contrato largo" : "Then $20/month · No long contract"}</small></span>
          </div>
          <Link className="starter-discovery-link" href="/pricing#package-finder">
            <span><b>{es ? "¿Necesitas más que un sitio?" : "Need more than a website?"}</b><small>{es ? "Compara los paquetes o recibe una recomendación en 60 segundos." : "Compare every package or get a recommendation in 60 seconds."}</small></span>
            {es ? "Encontrar mi paquete" : "Find my package"}<ArrowRight />
          </Link>
          <div className="platform-sales-actions">
            <Link className="button starter-button" href="/start?plan=ready-website">{es ? "Obtener mi sitio por $99" : "Get my $99 website"}<ArrowRight /></Link>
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
          <TemplateVisual template={template} locale={locale} mode="console" />
          <footer>
            <button aria-label={es ? "Diseño anterior" : "Previous design"} onClick={() => setActive((active - 1 + highlights.length) % highlights.length)}><ChevronLeft /></button>
            <span><b>{template.name[locale]}</b><small>{template.categoryName[locale]}</small></span>
            <button aria-label={es ? "Siguiente diseño" : "Next design"} onClick={() => setActive((active + 1) % highlights.length)}><ChevronRight /></button>
          </footer>
        </div>
      </section>

      <section className="platform-value section-shell">
        <div className="section-heading">
          <span className="eyebrow">{es ? "UN PROCESO SENCILLO Y TERMINADO" : "A SIMPLE, FINISHED PROCESS"}</span>
          <h2>{es ? "Tú eliges la dirección. SEAINT entrega el sitio terminado." : "You choose the direction. SEAINT delivers the finished website."}</h2>
        </div>
        <div className="platform-value-grid">
          {[
            [MonitorSmartphone, es ? "Elige tu dirección" : "Choose your direction", es ? "Quince diseños profesionales creados para negocios de servicios." : "Fifteen professional directions created for service businesses."],
            [Sparkles, es ? "Lo personalizamos" : "We personalize it", es ? "Tu marca, servicios, fotos, información y contenido bilingüe." : "Your brand, services, photos, information, and bilingual content."],
            [CalendarCheck, es ? "Convierte visitantes" : "Convert visitors", es ? "Llamadas, textos, email y solicitudes de reserva en una sola página." : "Calls, texts, email, and booking requests from one clear page."],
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
        {!compact && <PackageFinder />}
        <div className="platform-pricing-grid" id="all-packages">
          {(Object.keys(platformPlans) as PlanKey[]).map((key, index) => {
            const plan = platformPlans[key];
            const custom = plan.setup === null;
            return (
              <article key={key} className={key === "ready-website" ? "featured starter-plan" : ""}>
                {key === "ready-website" && <em className="offer-ribbon">{es ? "MEJOR FORMA DE COMENZAR" : "BEST WAY TO START"}</em>}
                <span className="demo-label">0{index + 1}</span>
                <h2>{plan.name[locale]}</h2>
                <p>{plan.summary[locale]}</p>
                <strong>{custom ? money(null, locale) : <>{money(plan.setup, locale)} <small>{es ? "instalación" : "setup"}</small></>}</strong>
                {!custom && <b>{money(plan.monthly, locale)}/{es ? "mes" : "month"}</b>}
                <ul>{plan.features[locale].map((feature) => <li key={feature}><Check />{feature}</li>)}</ul>
                {custom
                  ? <BookingLink ariaLabel={es ? "Solicitar cotización personalizada" : "Request a custom quote"}>{es ? "Solicitar cotización" : "Request a custom quote"}</BookingLink>
                  : <Link className="button" href={`/start?plan=${key}`}>{key === "ready-website" ? (es ? "Crear mi sitio por $99" : "Build my $99 website") : (es ? "Crear mi plataforma" : "Build my platform")}<ArrowRight /></Link>}
              </article>
            );
          })}
        </div>
        {compact && (
          <div className="pricing-discovery-cta">
            <span><b>{es ? "¿No sabes cuál necesitas?" : "Not sure which one fits?"}</b><small>{es ? "Cuéntanos tu presupuesto, industria y objetivo." : "Tell us your budget, industry, and goal."}</small></span>
            <Link className="button" href="/pricing#package-finder">{es ? "Encontrar mi paquete" : "Find my package"}<ArrowRight /></Link>
          </div>
        )}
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
      <TemplateVisual template={template} locale={locale} />
      <div><span><b>{template.name[locale]}</b><small>{template.categoryName[locale]} · {es ? "Foto incluida o usa la tuya" : "Photo included or use your own"}</small></span><Link href={`/templates/${template.category}/${template.tone}`}>{es ? "Ver sitio" : "View site"}<ArrowRight /></Link></div>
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
        <div>
          <Link href="/templates">{es ? "Todos los diseños" : "All designs"}</Link>
          <a className="template-code-link" href={`/api/platform/site-code?template=${template.slug}&locale=${locale}`}><Download />{es ? "Descargar código" : "Download code"}</a>
          <Link className="button" href={`/start?template=${template.slug}`}>{es ? "Personalizar este sitio" : "Customize this site"}<ArrowRight /></Link>
        </div>
      </div>
      <div className="template-full-preview">
        <TemplateVisual template={template} locale={locale} mode="full" />
        <section className="template-preview-story">
          <header><span>01</span><h2>{es ? "Una experiencia completa, no solo una portada." : "A complete experience, not only a hero."}</h2></header>
          <div>
            {[
              es ? "Inicio que presenta el negocio" : "Home that presents the business",
              es ? "Servicios que se entienden" : "Services people understand",
              es ? "Trabajo que genera confianza" : "Work that earns trust",
              es ? "Llamar, texto, reservar y email" : "Call, text, book, and email",
            ].map((item, index) => <article key={item}><small>0{index + 1}</small><h3>{item}</h3><p>{es ? "Cada sección se personaliza con tu contenido, colores, fotos y objetivo." : "Every section is personalized with your content, colors, photography, and goal."}</p></article>)}
          </div>
        </section>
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
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [heroPreview, setHeroPreview] = useState("");
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const idempotencyKey = useRef("");
  const steps = es ? ["Sistema", "Industria", "Diseño", "Negocio", "Marca", "Revisión"] : ["System", "Industry", "Design", "Business", "Brand", "Review"];
  const activeTemplate = templateBySlug(template) ?? startingTemplate;
  const serviceList = services.split(",").map((item) => item.trim()).filter(Boolean);

  useEffect(() => () => {
    if (heroPreview) URL.revokeObjectURL(heroPreview);
  }, [heroPreview]);

  useEffect(() => {
    if (!idempotencyKey.current) idempotencyKey.current = globalThis.crypto.randomUUID();
  }, []);

  const chooseHeroFile = (file: File | null) => {
    if (heroPreview) URL.revokeObjectURL(heroPreview);
    setHeroFile(file);
    setHeroPreview(file ? URL.createObjectURL(file) : "");
  };

  const submit = async () => {
    if (submissionStatus === "submitting") return;
    const errors = validateIntakeInput({ business, email, phone, services: serviceList, logo: logoFile, hero: heroFile, photos: photoFiles }, locale);
    setValidationErrors(errors);
    if (errors.length) {
      setSubmissionStatus("error");
      setSubmissionMessage(es ? "Corrige los campos indicados antes de continuar." : "Correct the items below before continuing.");
      return;
    }
    setSubmissionStatus("submitting");
    setSubmissionMessage("");
    if (!idempotencyKey.current) {
      setSubmissionStatus("error");
      setSubmissionMessage(es ? "La protección de reintento todavía se está preparando. Intenta de nuevo." : "Retry protection is still preparing. Please try again.");
      return;
    }
    const payload = {
      plan,
      category,
      template,
      business,
      email,
      phone,
      services: serviceList,
      primaryColor,
      secondaryColor,
      logoName: logoFile?.name || "",
      photoNames: photoFiles.map((file) => file.name),
      heroImage: activeTemplate.heroImage,
      heroName: heroFile?.name || "",
      locale,
      website: "",
    };
    const form = new FormData();
    form.set("payload", JSON.stringify(payload));
    if (logoFile) form.set("logo", logoFile);
    if (heroFile) form.set("hero", heroFile);
    photoFiles.forEach((file) => form.append("photos", file));
    try {
      const result = await submitWebsiteIntake(form, idempotencyKey.current);
      setSubmissionStatus("idle");
      if (result.id) {
        window.location.assign(`/checkout/${plan}?intakeId=${encodeURIComponent(result.id)}`);
        return;
      }
      setSubmitted(true);
    } catch (error) {
      const timedOut = error instanceof IntakeSubmissionError && error.timedOut;
      setSubmissionStatus("error");
      setSubmissionMessage(timedOut
        ? (es ? "La conexión tardó demasiado. Tus datos siguen aquí; vuelve a intentar." : "The connection timed out. Your details are still here; try again.")
        : (error instanceof Error ? error.message : (es ? "No pudimos guardar la solicitud." : "We could not save the intake.")));
    }
  };

  const downloadCode = async () => {
    const response = await fetch("/api/platform/site-code", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        template,
        locale,
        business: business || (es ? "Tu Empresa" : "Your Company"),
        email: email || "hello@yourcompany.com",
        phone,
        services: serviceList,
        primaryColor,
        secondaryColor,
        heroImage: activeTemplate.heroImage,
      }),
    });
    if (!response.ok) return;
    const blobUrl = URL.createObjectURL(await response.blob());
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = `${(business || "website").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`;
    anchor.click();
    URL.revokeObjectURL(blobUrl);
  };

  if (submitted) return <section className="platform-success section-shell"><ShieldCheck /><span className="eyebrow">{es ? "SITIO GENERADO · SOLICITUD RECIBIDA" : "WEBSITE GENERATED · INTAKE RECEIVED"}</span><h1>{es ? "Tu sitio ya tiene dirección." : "Your website already has a direction."}</h1><p>{es ? "Tu información y archivos se guardaron de forma privada. SEAINT revisará el borrador antes de publicarlo." : "Your information and files were stored privately. SEAINT will review the draft before it is published."}</p><div className="platform-sales-actions"><button className="button button-ghost" onClick={downloadCode}><Download />{es ? "Descargar código" : "Download code"}</button><Link className="button" href="/">{es ? "Volver al inicio" : "Return home"}<ArrowRight /></Link></div></section>;

  return (
    <section className="start-experience section-shell">
      <div className="section-heading"><span className="eyebrow">{es ? "COMIENZA TU SITIO" : "START YOUR WEBSITE"}</span><h1>{es ? "Tu dirección, contenido y sistema en un solo flujo." : "Your direction, content, and system in one flow."}</h1></div>
      <ol className="start-progress">{steps.map((label, index) => <li className={index <= step ? "active" : ""} key={label}><i>{index + 1}</i>{label}</li>)}</ol>
      <div className="start-panel">
        {step === 0 && <div className="start-options">{(["ready-website", "booking-platform"] as const).map((key) => <button className={plan === key ? "active" : ""} onClick={() => setPlan(key)} key={key}>{key === "ready-website" && <small className="start-best-value">{es ? "FORMA MÁS RÁPIDA DE EMPEZAR" : "FASTEST WAY TO START"}</small>}<b>{platformPlans[key].name[locale]}</b><span>{money(platformPlans[key].setup, locale)} + {money(platformPlans[key].monthly, locale)}/{es ? "mes" : "mo"}</span><p>{platformPlans[key].summary[locale]}</p></button>)}</div>}
        {step === 1 && <div className="start-options categories">{(["contractor", "beauty", "restaurant", "professional", "portfolio"] as TemplateCategory[]).map((key) => <button className={category === key ? "active" : ""} onClick={() => { setCategory(key); setTemplate(templateCatalog.find((item) => item.category === key)!.slug); }} key={key}><b>{templateCatalog.find((item) => item.category === key)!.categoryName[locale]}</b><span>{templateCatalog.filter((item) => item.category === key).length} {es ? "direcciones" : "directions"}</span></button>)}</div>}
        {step === 2 && <div className="start-template-options">{templateCatalog.filter((item) => item.category === category).map((item) => <button key={item.slug} className={template === item.slug ? "active" : ""} onClick={() => setTemplate(item.slug)}><TemplateVisual template={item} locale={locale} mode="builder" /><b>{item.name[locale]}</b></button>)}</div>}
        {step === 3 && <div className="start-fields"><label>{es ? "Nombre del negocio" : "Business name"}<input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder={es ? "Tu empresa" : "Your Company"} /></label><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="owner@company.com" /></label><label>{es ? "Teléfono" : "Phone"}<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="(615) 555-0142" /></label><label>{es ? "Servicios (separados por coma)" : "Services (comma separated)"}<textarea value={services} onChange={(event) => setServices(event.target.value)} placeholder={es ? "Remodelación, pintura, techos" : "Remodeling, painting, roofing"} /></label><p><LockKeyhole />{es ? "Tu borrador será privado hasta que SEAINT lo revise y publique." : "Your draft stays private until SEAINT reviews and publishes it."}</p></div>}
        {step === 4 && <div className="start-brand-layout"><div className="start-fields">
          <label>{es ? "Color principal" : "Primary color"}<span className="color-input"><input type="color" value={primaryColor} onChange={(event) => setPrimaryColor(event.target.value)} /><input value={primaryColor} onChange={(event) => setPrimaryColor(event.target.value)} /></span></label>
          <label>{es ? "Color secundario" : "Secondary color"}<span className="color-input"><input type="color" value={secondaryColor} onChange={(event) => setSecondaryColor(event.target.value)} /><input value={secondaryColor} onChange={(event) => setSecondaryColor(event.target.value)} /></span></label>
          <label>Logo<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => setLogoFile(event.target.files?.[0] || null)} /><small>{logoFile?.name || (es ? "PNG, JPG o WEBP · máximo 8 MB" : "PNG, JPG, or WEBP · 8 MB max")}</small></label>
          <fieldset className="hero-photo-field"><legend>{es ? "Foto principal" : "Hero background"}</legend><button type="button" className={!heroFile ? "active" : ""} onClick={() => chooseHeroFile(null)}><ImageIcon /><span><b>{es ? "Usar foto SEAINT" : "Use SEAINT photo"}</b><small>{es ? "Fotografía realista incluida" : "Realistic photography included"}</small></span></button><label className={heroFile ? "active" : ""}><Upload /><span><b>{es ? "Subir mi foto" : "Upload my photo"}</b><small>{heroFile?.name || (es ? "JPG, PNG o WEBP · máximo 8 MB" : "JPG, PNG, or WEBP · 8 MB max")}</small></span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => chooseHeroFile(event.target.files?.[0] || null)} /></label></fieldset>
          <label>{es ? "Fotos de proyectos" : "Project photos"}<input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={(event) => setPhotoFiles(Array.from(event.target.files ?? []).slice(0, 15))} /><small>{photoFiles.length ? `${photoFiles.length} ${es ? "seleccionadas" : "selected"}` : (es ? "Hasta 15 imágenes · 8 MB cada una" : "Up to 15 images · 8 MB each")}</small></label>
        </div><div className="start-personal-preview"><TemplateVisual template={activeTemplate} locale={locale} mode="builder" business={business} heroImage={heroPreview || activeTemplate.heroImage} accent={primaryColor} /><span>{serviceList.slice(0, 3).join(" · ") || (es ? "Tus servicios aparecerán aquí" : "Your services appear here")}</span></div></div>}
        {step === 5 && <div className="start-final-review"><TemplateVisual template={activeTemplate} locale={locale} mode="full" business={business} heroImage={heroPreview || activeTemplate.heroImage} accent={primaryColor} /><div className="start-review"><span><small>{es ? "Sistema" : "System"}</small><b>{platformPlans[plan].name[locale]}</b></span><span><small>{es ? "Diseño" : "Design"}</small><b>{activeTemplate.name[locale]}</b></span><span><small>{es ? "Negocio" : "Business"}</small><b>{business || "—"}</b></span><span><small>{es ? "Contenido" : "Content"}</small><b>{serviceList.length} {es ? "servicios" : "services"} · {photoFiles.length} {es ? "fotos" : "photos"}</b></span></div><button type="button" className="button button-ghost start-download-code" onClick={downloadCode}><Download />{es ? "Descargar código generado" : "Download generated code"}</button></div>}
        {submissionStatus === "error" && <div className="start-error" role="alert"><p>{submissionMessage || (es ? "No pudimos guardar la solicitud." : "We could not save the intake.")}</p>{validationErrors.length > 0 && <ul>{validationErrors.map((message) => <li key={message}>{message}</li>)}</ul>}{step === 5 && validationErrors.length === 0 && <button type="button" onClick={submit}><RefreshCw />{es ? "Volver a intentar" : "Try again"}</button>}</div>}
        <div className="start-actions">
          <button className="button button-ghost" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}><ChevronLeft />{es ? "Atrás" : "Back"}</button>
          {step < 5
            ? <button className="button" disabled={(step === 3 && (!business.trim() || !email.includes("@") || phone.trim().length < 7 || !services.trim()))} onClick={() => setStep(Math.min(5, step + 1))}>{es ? "Continuar" : "Continue"}<ArrowRight /></button>
            : <button className="button starter-button" disabled={submissionStatus === "submitting"} onClick={submit}>{submissionStatus === "submitting" ? (es ? "Guardando…" : "Saving…") : (plan === "ready-website" ? (es ? "Crear mi sitio por $99" : "Create my $99 website") : (es ? "Crear mi plataforma" : "Create my platform"))}<ArrowRight /></button>}
        </div>
      </div>
    </section>
  );
}
