"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  ExternalLink,
  Globe2,
  LayoutDashboard,
  LifeBuoy,
  LockKeyhole,
  Search,
  Settings2,
  TicketCheck,
  Users,
} from "lucide-react";
import { correctionAllowance, normalizeHostname, validateHostname, type PlanKey } from "@/lib/platform";
import { useLocale } from "@/components/locale-provider";

type RequestState = "idle" | "sending" | "sent" | "error";

export function SupportRequestExperience({ plan = "ready-website", used = 0 }: { plan?: PlanKey; used?: number }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const allowance = correctionAllowance(plan, used);
  const [state, setState] = useState<RequestState>("idle");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("sending");
    const response = await fetch("/api/support-tickets", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title, details, category: "content-correction", priority: "normal", website: "" }),
    });
    setState(response.ok ? "sent" : "error");
  }

  return (
    <section className="support-experience section-shell">
      <div className="section-heading">
        <span className="eyebrow">{es ? "SOPORTE SIN EDITOR COMPLICADO" : "SUPPORT WITHOUT A COMPLICATED EDITOR"}</span>
        <h1>{es ? "Dinos qué corregir. Nosotros lo hacemos." : "Tell us what to correct. We handle it."}</h1>
        <p>{es ? "Las solicitudes quedan registradas, protegidas y visibles para el equipo SEAINT." : "Requests are recorded, protected, and visible to the SEAINT team."}</p>
      </div>
      <div className="support-layout">
        <aside>
          <TicketCheck />
          <strong>{allowance.remaining}</strong>
          <span>{es ? "corrección incluida disponible" : "included correction available"}</span>
          <small>{allowance.used} / {allowance.included} {es ? "usadas este periodo" : "used this period"}</small>
          {allowance.paymentRequired && <p>{es ? "Esta solicitud requiere aprobación de un complemento antes de comenzar." : "This request requires add-on approval before work begins."}</p>}
        </aside>
        {state === "sent" ? (
          <div className="support-success"><CheckCircle2 /><h2>{es ? "Solicitud registrada" : "Request recorded"}</h2><p>{es ? "Recibirás actualizaciones cuando SEAINT revise y complete el cambio." : "You will receive updates when SEAINT reviews and completes the change."}</p><button className="button" onClick={() => { setState("idle"); setTitle(""); setDetails(""); }}>{es ? "Enviar otra" : "Send another"}</button></div>
        ) : (
          <form onSubmit={submit}>
            <label>{es ? "¿Qué deseas corregir?" : "What should be corrected?"}<input required minLength={4} maxLength={120} value={title} onChange={(event) => setTitle(event.target.value)} placeholder={es ? "Ej. Actualizar número de teléfono" : "Example: Update phone number"} /></label>
            <label>{es ? "Instrucciones" : "Instructions"}<textarea required minLength={10} maxLength={4000} value={details} onChange={(event) => setDetails(event.target.value)} placeholder={es ? "Indica la página, el texto actual y el texto correcto." : "Include the page, current text, and corrected text."} /></label>
            <input className="honeypot" tabIndex={-1} autoComplete="off" name="website" />
            {state === "error" && <p role="alert">{es ? "No pudimos enviar la solicitud. Inicia sesión e inténtalo de nuevo." : "We could not submit the request. Sign in and try again."}</p>}
            <button className="button" disabled={state === "sending"}>{state === "sending" ? (es ? "Enviando…" : "Sending…") : (es ? "Enviar solicitud" : "Submit request")}<ArrowRight /></button>
          </form>
        )}
      </div>
    </section>
  );
}

const sampleBookings = [
  { time: "09:00", name: "Jordan Lee", service: "Project consultation", status: "confirmed" },
  { time: "11:30", name: "María Ortiz", service: "On-site estimate", status: "pending" },
  { time: "14:00", name: "Evan Brooks", service: "Follow-up", status: "confirmed" },
];

export function BookingDashboardExperience({ organization = "Your Company", module = "overview" }: { organization?: string; module?: string }) {
  const [active, setActive] = useState(module);
  const [day, setDay] = useState(0);
  const modules = [
    ["overview", "Overview", LayoutDashboard],
    ["bookings", "Bookings", CalendarDays],
    ["customers", "Customers", Users],
    ["services", "Services", Settings2],
    ["availability", "Availability", Clock3],
    ["analytics", "Analytics", CircleDollarSign],
  ] as const;
  const days = ["Mon 29", "Tue 30", "Wed 31"];

  return (
    <div className="booking-dashboard">
      <aside>
        <Link href="/" className="dashboard-brand">BOOKING OS <small>BY SEAINT</small></Link>
        <nav>{modules.map(([key, label, Icon]) => <button key={key} className={active === key ? "active" : ""} onClick={() => setActive(key)}><Icon />{label}</button>)}</nav>
        <Link href="/request-change"><LifeBuoy />Request a website change</Link>
      </aside>
      <main>
        <header><div><span>OPERATIONS</span><h1>{organization}</h1></div><div><button aria-label="Previous day" onClick={() => setDay(Math.max(0, day - 1))}><ChevronLeft /></button><b>{days[day]}</b><button aria-label="Next day" onClick={() => setDay(Math.min(days.length - 1, day + 1))}><ChevronRight /></button></div></header>
        <section className="dashboard-stats">
          <article><span>Today</span><b>3</b><small>bookings</small></article>
          <article><span>Pending</span><b>1</b><small>needs review</small></article>
          <article><span>This month</span><b>24</b><small>customers</small></article>
          <article><span>Utilization</span><b>72%</b><small>available time</small></article>
        </section>
        <section className="dashboard-workspace">
          <header><div><span>{active.toUpperCase()}</span><h2>{active === "overview" ? "Today’s schedule" : modules.find(([key]) => key === active)?.[1]}</h2></div><button><Search /> Search</button></header>
          {active === "availability" ? (
            <div className="availability-grid">{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((name) => <label key={name}><input type="checkbox" defaultChecked /><span>{name}</span><b>8:00 AM — 5:00 PM</b></label>)}</div>
          ) : active === "services" ? (
            <div className="service-list">{["Project consultation", "On-site estimate", "Follow-up"].map((name, index) => <article key={name}><i>{index + 1}</i><span><b>{name}</b><small>{index === 1 ? "90 minutes" : "45 minutes"}</small></span><button>Edit</button></article>)}</div>
          ) : (
            <div className="booking-list">{sampleBookings.map((booking) => <article key={booking.time}><time>{booking.time}</time><span><b>{booking.name}</b><small>{booking.service}</small></span><i className={booking.status}>{booking.status}</i><button>View <ArrowRight /></button></article>)}</div>
          )}
        </section>
      </main>
    </div>
  );
}

export function DomainConnectExperience() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [hostname, setHostname] = useState("");
  const [state, setState] = useState<RequestState>("idle");
  const normalized = useMemo(() => normalizeHostname(hostname), [hostname]);
  const valid = validateHostname(hostname);

  async function connect() {
    setState("sending");
    const response = await fetch("/api/domains", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ hostname }),
    });
    setState(response.ok ? "sent" : "error");
  }

  return (
    <section className="domain-connect section-shell">
      <div><span className="eyebrow">{es ? "DOMINIO PROPIO" : "CUSTOM DOMAIN"}</span><h1>{es ? "Conecta el nombre que tus clientes ya conocen." : "Connect the name your customers already know."}</h1><p>{es ? "Nunca compartas contraseñas. SEAINT muestra exactamente qué registro DNS debe agregar el propietario." : "Never share passwords. SEAINT shows the exact DNS record the owner should add."}</p></div>
      <div className="domain-panel">
        <Globe2 />
        <label>{es ? "Dominio" : "Domain"}<input value={hostname} onChange={(event) => { setHostname(event.target.value); setState("idle"); }} placeholder="www.yourcompany.com" /></label>
        {hostname && <p className={valid ? "valid" : "invalid"}>{valid ? <><CheckCircle2 />{normalized}</> : (es ? "Escribe un dominio válido." : "Enter a valid domain.")}</p>}
        <button className="button" disabled={!valid || state === "sending"} onClick={connect}>{state === "sent" ? (es ? "Solicitud creada" : "Connection requested") : (es ? "Solicitar conexión" : "Request connection")}<ArrowRight /></button>
        <small><LockKeyhole />{es ? "La activación requiere verificación DNS y SSL." : "Activation requires DNS and SSL verification."}</small>
      </div>
    </section>
  );
}

export function AdminPlatformDashboard({ title = "Platform overview", module = "overview" }: { title?: string; module?: string }) {
  const items = ["Orders", "Customers", "Sites", "Templates", "Domains", "Bookings", "Tickets", "Subscriptions", "Enterprise", "System"];
  return (
    <main className="admin-platform">
      <header><div><span>SEAINT CONTROL PLANE</span><h1>{title}</h1></div><Link href="/" target="_blank">Open public site <ExternalLink /></Link></header>
      <nav>{items.map((item) => <Link className={module === item.toLowerCase() ? "active" : ""} key={item} href={`/admin/${item.toLowerCase()}`}>{item}</Link>)}</nav>
      <section className="admin-platform-stats">
        <article><span>Draft sites</span><b>—</b><small>Live data after migration</small></article>
        <article><span>Pending domains</span><b>—</b><small>Verification queue</small></article>
        <article><span>Open tickets</span><b>—</b><small>Correction workflow</small></article>
        <article><span>Failed payments</span><b>—</b><small>Needs attention</small></article>
      </section>
      <section className="admin-empty"><LockKeyhole /><h2>Organization-scoped operations</h2><p>This screen reads production records only after Supabase is connected and the Booking Platform expansion migration is applied. It never invents customer data.</p></section>
    </main>
  );
}
