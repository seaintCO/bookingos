"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  Clipboard,
  FileImage,
  Globe2,
  MessageSquareText,
  QrCode,
  RefreshCw,
  Send,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { generateReviewRequest, type ReviewTone } from "@/lib/review-request";
import { industryIntakeTemplates, intakeIndustries, type IntakeQuestion } from "@/lib/smart-intake";

type DemoStage = "intake" | "lead" | "booked" | "completed" | "review";
const stages: DemoStage[] = ["intake", "lead", "booked", "completed", "review"];

const bookingPillars = [
  { icon: Globe2, en: "Website", es: "Sitio web", enBody: "A bilingual, conversion-ready home for your business.", esBody: "Una presencia bilingüe diseñada para convertir." },
  { icon: CalendarCheck2, en: "Booking", es: "Reservas", enBody: "Let customers request or schedule the right service.", esBody: "Permite solicitar o agendar el servicio correcto." },
  { icon: UserRoundCheck, en: "Lead capture", es: "Captura de prospectos", enBody: "Keep every inquiry organized with its source and status.", esBody: "Organiza cada consulta con su fuente y estado." },
  { icon: FileImage, en: "Smart intake", es: "Formulario inteligente", enBody: "Collect the details, dates, budget, and photos your team needs.", esBody: "Recopila detalles, fechas, presupuesto y fotos." },
  { icon: QrCode, en: "Review growth", es: "Crecimiento de reseñas", enBody: "Prepare honest-feedback requests with links and QR readiness.", esBody: "Prepara solicitudes honestas con enlaces y QR." },
  { icon: MessageSquareText, en: "Customer follow-up", es: "Seguimiento al cliente", enBody: "See the next step from first contact through completion.", esBody: "Visualiza el próximo paso desde el contacto hasta el cierre." },
] as const;

export function SeaintBookingPillars() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="booking-pillars autnmous-section" aria-labelledby="booking-pillars-title">
      <div className="autnmous-section-heading">
        <span>01 · SEAINT BOOKING · {es ? "SISTEMA DE CRECIMIENTO" : "GROWTH SYSTEM"}</span>
        <h2 id="booking-pillars-title">{es ? "Seis capacidades. Un recorrido conectado." : "Six capabilities. One connected customer journey."}</h2>
        <p>{es ? "Cada módulo tiene un trabajo claro y comparte el contexto que tu equipo necesita para actuar." : "Every module has a clear job and shares the context your team needs to act."}</p>
      </div>
      <div>{bookingPillars.map((pillar, index) => { const Icon = pillar.icon; return <article key={pillar.en}><span>0{index + 1}</span><Icon /><h3>{es ? pillar.es : pillar.en}</h3><p>{es ? pillar.esBody : pillar.enBody}</p></article>; })}</div>
    </section>
  );
}

function DemoField({ question, locale, value, onChange }: { question: IntakeQuestion; locale: "en" | "es"; value: string; onChange: (value: string) => void }) {
  const label = question.label[locale];
  const options = question.options?.[locale] ?? [];
  if (question.type === "select" || question.type === "multiselect" || question.type === "budget-range") {
    return <label><span>{label}{question.required ? " *" : ""}</span><select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}><option value="">—</option>{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
  }
  if (question.type === "textarea") return <label><span>{label}</span><textarea aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} /></label>;
  if (question.type === "checkbox") return <label className="growth-demo-check"><input aria-label={label} type="checkbox" checked={value === "yes"} onChange={(event) => onChange(event.target.checked ? "yes" : "")} /><span>{label}</span></label>;
  if (question.type === "file-upload") return <button type="button" className="growth-demo-upload" aria-label={label} onClick={() => onChange(value ? "" : "demo-file.jpg")}><FileImage /><span><b>{label}</b><small>{value || (locale === "es" ? "Agregar archivo de demostración" : "Add demo file")}</small></span>{value && <Check />}</button>;
  const type = question.type === "phone" || question.type === "email" || question.type === "date" || question.type === "time" ? question.type : "text";
  return <label><span>{label}{question.required ? " *" : ""}</span><input aria-label={label} type={type} value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}

export function ReviewRequestGenerator() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [customer, setCustomer] = useState("Maria");
  const [business, setBusiness] = useState("Rivera Remodeling");
  const [service, setService] = useState(es ? "la remodelación de cocina" : "the kitchen remodel");
  const [staff, setStaff] = useState("Alex");
  const [tone, setTone] = useState<ReviewTone>("warm");
  const [language, setLanguage] = useState<"en" | "es">(locale);
  const [reviewUrl, setReviewUrl] = useState("https://g.page/r/example/review");
  const [detail, setDetail] = useState("");
  const [channel, setChannel] = useState<"sms" | "email" | "whatsapp" | "short">("sms");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => generateReviewRequest({
    customerFirstName: customer,
    businessName: business,
    serviceCompleted: service,
    staffMember: staff,
    tone,
    language,
    reviewUrl,
    thankYouDetail: detail,
  }), [business, customer, detail, language, reviewUrl, service, staff, tone]);
  const message = output[channel];
  const cycleTone = () => setTone((current) => current === "warm" ? "professional" : current === "professional" ? "concise" : "warm");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="review-generator" aria-labelledby="review-generator-title">
      <header><span><Sparkles />{es ? "GENERADOR DE SOLICITUDES DE RESEÑA" : "REVIEW-REQUEST GENERATOR"}</span><small>{es ? "VISTA PREVIA · MENSAJES PARA CLIENTES REALES" : "PRODUCT PREVIEW · MESSAGES FOR REAL CUSTOMERS"}</small></header>
      <div className="review-generator-grid">
        <div className="review-generator-fields">
          <h3 id="review-generator-title">{es ? "Crea una solicitud respetuosa y personalizada." : "Create a respectful, personalized request."}</h3>
          <div className="review-field-grid">
            <label>{es ? "Nombre del cliente" : "Customer first name"}<input value={customer} onChange={(event) => setCustomer(event.target.value)} /></label>
            <label>{es ? "Negocio" : "Business"}<input value={business} onChange={(event) => setBusiness(event.target.value)} /></label>
            <label>{es ? "Servicio realizado" : "Service completed"}<input value={service} onChange={(event) => setService(event.target.value)} /></label>
            <label>{es ? "Miembro del equipo" : "Staff member"}<input value={staff} onChange={(event) => setStaff(event.target.value)} /></label>
            <label>{es ? "Tono" : "Tone"}<select value={tone} onChange={(event) => setTone(event.target.value as ReviewTone)}><option value="warm">{es ? "Cálido" : "Warm"}</option><option value="professional">{es ? "Profesional" : "Professional"}</option><option value="concise">{es ? "Breve" : "Concise"}</option></select></label>
            <label>{es ? "Idioma del mensaje" : "Message language"}<select value={language} onChange={(event) => setLanguage(event.target.value as "en" | "es")}><option value="en">English</option><option value="es">Español</option></select></label>
          </div>
          <label>{es ? "Enlace de Google u otra plataforma" : "Google or other review link"}<input type="url" value={reviewUrl} onChange={(event) => setReviewUrl(event.target.value)} /></label>
          <label>{es ? "Detalle opcional de agradecimiento" : "Optional thank-you detail"}<input value={detail} onChange={(event) => setDetail(event.target.value)} placeholder={es ? "su paciencia durante el proyecto" : "your patience during the project"} /></label>
          <p><UserRoundCheck />{es ? "La solicitud invita a una opinión honesta. No escribe ni inventa una reseña por el cliente." : "The request invites honest feedback. It never writes or invents a customer review."}</p>
        </div>
        <div className="review-output">
          <nav aria-label={es ? "Formato del mensaje" : "Message format"}>{(["sms", "email", "whatsapp", "short"] as const).map((item) => <button type="button" key={item} className={channel === item ? "active" : ""} aria-pressed={channel === item} onClick={() => setChannel(item)}>{item === "short" ? (es ? "Breve" : "Short") : item.toUpperCase()}</button>)}</nav>
          <div className="review-message"><MessageSquareText /><p>{message}</p><small>{message.length} {es ? "caracteres" : "characters"}</small></div>
          <div className="review-output-actions"><button type="button" onClick={copy}><Clipboard />{copied ? (es ? "Copiado" : "Copied") : (es ? "Copiar" : "Copy")}</button><button type="button" onClick={cycleTone}><RefreshCw />{es ? "Regenerar" : "Regenerate"}</button></div>
          {output.hasValidReviewUrl && <div className="review-qr-preview" aria-label={es ? "Vista previa del código QR" : "QR code preview"}><div className="qr-preview-pattern"><QrCode /></div><span><b>{es ? "QR listo para enlazar" : "QR link ready"}</b><small>{es ? "Vista previa del destino de reseña" : "Review destination preview"}</small></span></div>}
        </div>
      </div>
    </section>
  );
}

export function SeaintBookingGrowthDemo() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [industryId, setIndustryId] = useState("construction");
  const [stage, setStage] = useState<DemoStage>("intake");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const industry = industryIntakeTemplates[industryId];
  const stageIndex = stages.indexOf(stage);
  const stageLabels = es ? ["Formulario", "Prospecto", "Reserva", "Completado", "Reseña"] : ["Intake", "Lead", "Booked", "Completed", "Review"];
  const advance = () => setStage(stages[Math.min(stages.length - 1, stageIndex + 1)]);
  const reset = () => { setStage("intake"); setAnswers({}); };

  return (
    <section className="booking-growth-demo autnmous-section" aria-labelledby="booking-growth-title">
      <div className="autnmous-section-heading">
        <span>02 · SEAINT BOOKING · {es ? "DEMOSTRACIÓN DEL PRODUCTO" : "PRODUCT DEMO"}</span>
        <h2 id="booking-growth-title">{es ? "Del primer clic a la solicitud de una reseña honesta." : "From the first click to an honest review request."}</h2>
        <p>{es ? "Explora un recorrido simulado. Los nombres y estados son datos de demostración; no representan actividad real de clientes." : "Explore a simulated customer journey. Names and states are demo data and do not represent real customer activity."}</p>
      </div>
      <div className="growth-demo-industries" role="tablist" aria-label={es ? "Elegir industria" : "Choose industry"}>{intakeIndustries.map((item) => <button key={item.id} role="tab" aria-selected={industryId === item.id} className={industryId === item.id ? "active" : ""} onClick={() => { setIndustryId(item.id); reset(); }}>{item.label[locale]}</button>)}</div>
      <div className="growth-demo-shell">
        <header><span><i />{es ? "VISTA PREVIA · DATOS SIMULADOS" : "PRODUCT PREVIEW · SIMULATED DATA"}</span><button type="button" onClick={reset}><RefreshCw />{es ? "Reiniciar" : "Reset"}</button></header>
        <ol>{stageLabels.map((label, index) => <li key={label} className={index <= stageIndex ? "active" : ""}><i>{index < stageIndex ? <Check /> : index + 1}</i><span>{label}</span></li>)}</ol>
        <div className="growth-demo-body">
          <section className="growth-demo-intake">
            <span>{industry.label[locale]} · {es ? "FORMULARIO INTELIGENTE" : "SMART INTAKE"}</span>
            <h3>{es ? "Cuéntanos qué necesitas." : "Tell us what you need."}</h3>
            <div>{industry.questions.map((question) => <DemoField key={question.id} question={question} locale={locale} value={answers[question.id] ?? ""} onChange={(value) => setAnswers((current) => ({ ...current, [question.id]: value }))} />)}</div>
          </section>
          <aside className="growth-demo-record">
            <span>{es ? "REGISTRO DEL CLIENTE" : "CUSTOMER RECORD"}</span>
            <h3>{industry.customerLabel[locale]}</h3>
            <small>{industry.label[locale]} · Google Search</small>
            <dl>
              <div><dt>{es ? "Estado" : "Status"}</dt><dd>{stageLabels[stageIndex]}</dd></div>
              <div><dt>{es ? "Próximo paso" : "Next step"}</dt><dd>{stage === "intake" ? (es ? "Enviar formulario" : "Submit intake") : stage === "lead" ? (es ? "Confirmar horario" : "Confirm time") : stage === "booked" ? (es ? "Completar servicio" : "Complete service") : stage === "completed" ? (es ? "Preparar solicitud" : "Prepare request") : (es ? "Dar seguimiento" : "Track request")}</dd></div>
              <div><dt>{es ? "Fuente" : "Source"}</dt><dd>{es ? "Sitio web" : "Website"}</dd></div>
            </dl>
            {stage === "review" ? <div className="growth-demo-complete"><QrCode /><b>{es ? "Solicitud preparada" : "Request prepared"}</b><small>{es ? "Lista para envío humano" : "Ready for human send"}</small></div> : <button type="button" onClick={advance}><Send />{stage === "intake" ? (es ? "Simular nuevo prospecto" : "Simulate new lead") : stage === "lead" ? (es ? "Convertir en reserva" : "Convert to booking") : stage === "booked" ? (es ? "Marcar servicio completo" : "Mark service complete") : (es ? "Preparar solicitud de reseña" : "Prepare review request")}<ArrowRight /></button>}
            <p><CalendarCheck2 />{es ? "Nada se envía ni se guarda desde esta demostración." : "Nothing is sent or stored from this demonstration."}</p>
          </aside>
        </div>
      </div>
      <ReviewRequestGenerator />
    </section>
  );
}
