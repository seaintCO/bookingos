"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Copy,
  ExternalLink,
  FileText,
  Globe2,
  Inbox,
  LayoutDashboard,
  Link2,
  Menu,
  Plus,
  ReceiptText,
  Search,
  Send,
  Users,
  X,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import type {
  BookingStatus,
  DashboardBooking,
  DashboardData,
  DashboardInvoice,
  DashboardView,
  InvoiceStatus,
} from "@/lib/dashboard";

type Props = {
  initialData: DashboardData;
  initialView?: DashboardView;
  demo?: boolean;
};

const bookingStatuses: BookingStatus[] = [
  "requested",
  "qualified",
  "confirmed",
  "completed",
  "cancelled",
];

const invoiceStatuses: InvoiceStatus[] = [
  "draft",
  "sent",
  "viewed",
  "deposit_requested",
  "paid",
  "overdue",
  "cancelled",
];

export function BookingOSDashboard({
  initialData,
  initialView = "overview",
  demo = false,
}: Props) {
  const { locale } = useLocale();
  const es = locale === "es";
  const [data, setData] = useState(initialData);
  const [view, setView] = useState<DashboardView>(initialView);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const nav: Array<[DashboardView, typeof LayoutDashboard, string]> = [
    ["overview", LayoutDashboard, es ? "Resumen" : "Overview"],
    ["bookings", CalendarDays, es ? "Reservas" : "Bookings"],
    ["customers", Users, es ? "Clientes" : "Customers"],
    ["calendar", ClipboardList, es ? "Calendario" : "Calendar"],
    ["invoices", ReceiptText, es ? "Facturas" : "Invoices"],
    ["website", Globe2, es ? "Sitio web" : "Website"],
    ["integrations", Link2, es ? "Conexiones" : "Connections"],
  ];

  const openView = (next: DashboardView) => {
    setView(next);
    setMobileOpen(false);
    setNotice("");
  };

  const updateBooking = async (id: string, status: BookingStatus) => {
    const previous = data.bookings;
    setData((current) => ({
      ...current,
      bookings: current.bookings.map((booking) =>
        booking.id === id ? { ...booking, status } : booking,
      ),
    }));
    if (demo) return;
    const result = await callPortal({ action: "update_booking_status", id, status });
    if (!result.ok) {
      setData((current) => ({ ...current, bookings: previous }));
      setNotice(es ? "No se pudo actualizar la reserva." : "The booking could not be updated.");
    }
  };

  const updateInvoice = async (id: string, status: InvoiceStatus) => {
    const previous = data.invoices;
    setData((current) => ({
      ...current,
      invoices: current.invoices.map((invoice) =>
        invoice.id === id ? { ...invoice, status } : invoice,
      ),
    }));
    if (demo) return;
    const result = await callPortal({ action: "update_invoice_status", id, status });
    if (!result.ok) {
      setData((current) => ({ ...current, invoices: previous }));
      setNotice(es ? "No se pudo actualizar la factura." : "The invoice could not be updated.");
    }
  };

  const sendInvoice = async (invoice: DashboardInvoice) => {
    if (demo) {
      await updateInvoice(invoice.id, "sent");
      setNotice(es ? "Demostración: factura marcada como enviada." : "Demo: invoice marked as sent.");
      return;
    }
    setBusy(true);
    const result = await callPortal({ action: "send_invoice", id: invoice.id });
    setBusy(false);
    if (result.ok) {
      await updateInvoice(invoice.id, "sent");
      setNotice(es ? "Factura enviada." : "Invoice sent.");
    } else {
      setNotice(
        result.error ||
          (es
            ? "Conecta el proveedor de email para enviar facturas."
            : "Connect the email provider before sending invoices."),
      );
    }
  };

  const copy = async (value: string) => {
    await navigator.clipboard?.writeText(value);
    setNotice(es ? "Enlace copiado." : "Link copied.");
  };

  return (
    <div
      className="os-dashboard"
      style={{ "--dashboard-accent": data.settings.primaryColor } as React.CSSProperties}
    >
      <aside className={mobileOpen ? "os-sidebar open" : "os-sidebar"}>
        <div className="os-sidebar-brand">
          <span><i /> BOOKING OS</span>
          <small>{data.organizationName}</small>
        </div>
        <nav aria-label={es ? "Navegación del panel" : "Dashboard navigation"}>
          {nav.map(([id, Icon, label]) => (
            <button
              className={view === id ? "active" : ""}
              onClick={() => openView(id)}
              key={id}
            >
              <Icon aria-hidden="true" />
              {label}
              {id === "bookings" && data.bookings.filter((item) => item.status === "requested").length > 0 && (
                <b>{data.bookings.filter((item) => item.status === "requested").length}</b>
              )}
            </button>
          ))}
        </nav>
        <div className="os-sidebar-bottom">
          {demo ? (
            <Link href="/login">{es ? "Acceso de clientes" : "Customer sign in"} <ArrowUpRight /></Link>
          ) : (
            <Link href="/">{es ? "Ver Booking OS" : "View Booking OS"} <ArrowUpRight /></Link>
          )}
          <small>{demo ? (es ? "DATOS DE DEMOSTRACIÓN" : "DEMONSTRATION DATA") : (es ? "ESPACIO SEGURO" : "SECURE WORKSPACE")}</small>
        </div>
      </aside>

      {mobileOpen && <button className="os-sidebar-scrim" onClick={() => setMobileOpen(false)} aria-label={es ? "Cerrar menú" : "Close menu"} />}

      <section className="os-main">
        <header className="os-topbar">
          <button className="os-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label={es ? "Abrir menú" : "Open menu"}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <div>
            <small>{es ? "ESPACIO DE TRABAJO" : "CONTRACTOR WORKSPACE"}</small>
            <b>{nav.find(([id]) => id === view)?.[2]}</b>
          </div>
          <div className="os-top-actions">
            <button aria-label={es ? "Notificaciones" : "Notifications"}><Bell /></button>
            <span>{data.organizationName.slice(0, 2).toUpperCase()}</span>
          </div>
        </header>

        {notice && (
          <div className="os-notice" role="status">
            <Check /> {notice}
            <button onClick={() => setNotice("")}><X /></button>
          </div>
        )}

        <main className="os-content">
          {view === "overview" && (
            <Overview
              data={data}
              es={es}
              onView={openView}
              onNewInvoice={() => setInvoiceOpen(true)}
            />
          )}
          {view === "bookings" && (
            <Bookings
              bookings={data.bookings}
              es={es}
              search={search}
              setSearch={setSearch}
              updateBooking={updateBooking}
            />
          )}
          {view === "customers" && <Customers data={data} es={es} search={search} setSearch={setSearch} />}
          {view === "calendar" && <CalendarView bookings={data.bookings} es={es} />}
          {view === "invoices" && (
            <Invoices
              invoices={data.invoices}
              es={es}
              busy={busy}
              onCreate={() => setInvoiceOpen(true)}
              onStatus={updateInvoice}
              onSend={sendInvoice}
              onCopy={copy}
              demo={demo}
            />
          )}
          {view === "website" && (
            <WebsiteSettings
              data={data}
              es={es}
              demo={demo}
              onSaved={(settings) => {
                setData((current) => ({ ...current, settings }));
                setNotice(es ? "Configuración guardada." : "Settings saved.");
              }}
            />
          )}
          {view === "integrations" && (
            <Connections data={data} es={es} onView={openView} />
          )}
        </main>
      </section>

      {invoiceOpen && (
        <InvoiceComposer
          data={data}
          es={es}
          demo={demo}
          onClose={() => setInvoiceOpen(false)}
          onCreated={(invoice) => {
            setData((current) => ({ ...current, invoices: [invoice, ...current.invoices] }));
            setInvoiceOpen(false);
            setView("invoices");
            setNotice(es ? "Factura creada." : "Invoice created.");
          }}
        />
      )}
    </div>
  );
}

function Overview({
  data,
  es,
  onView,
  onNewInvoice,
}: {
  data: DashboardData;
  es: boolean;
  onView: (view: DashboardView) => void;
  onNewInvoice: () => void;
}) {
  const open = data.bookings.filter((item) => !["completed", "cancelled"].includes(item.status));
  const paid = data.invoices.filter((item) => item.status === "paid").reduce((sum, item) => sum + item.totalCents, 0);
  const outstanding = data.invoices.filter((item) => !["paid", "cancelled"].includes(item.status)).reduce((sum, item) => sum + item.totalCents, 0);
  const next = [...open].filter((item) => item.preferredAt).sort((a, b) => +new Date(a.preferredAt!) - +new Date(b.preferredAt!))[0];
  const metrics = [
    [es ? "Nuevos prospectos" : "New leads", data.bookings.filter((item) => item.status === "requested").length, es ? "requieren revisión" : "need review"],
    [es ? "Próximas citas" : "Upcoming bookings", open.filter((item) => item.preferredAt).length, es ? "en el calendario" : "on the calendar"],
    [es ? "Facturas pendientes" : "Outstanding invoices", money(outstanding), es ? "por cobrar" : "to collect"],
    [es ? "Pagado" : "Paid", money(paid), es ? "registrado" : "recorded"],
  ];
  return (
    <>
      <div className="os-page-heading">
        <div><span>{es ? "RESUMEN OPERATIVO" : "OPERATING OVERVIEW"}</span><h1>{es ? `Buenos días, ${data.settings.ownerName || "equipo"}.` : `Good morning, ${data.settings.ownerName || "team"}.`}</h1><p>{es ? "Tus prospectos, citas y cobros en un solo lugar." : "Your leads, appointments, and collections in one place."}</p></div>
        <div><button onClick={onNewInvoice}><Plus />{es ? "Nueva factura" : "New invoice"}</button><button onClick={() => onView("bookings")}><Inbox />{es ? "Ver prospectos" : "View leads"}</button></div>
      </div>
      <section className="os-metrics">
        {metrics.map(([label, value, note]) => <article key={String(label)}><span>{label}</span><b>{value}</b><small>{note}</small></article>)}
      </section>
      <section className="os-overview-grid">
        <article className="os-panel os-next-booking">
          <header><span>{es ? "PRÓXIMA VISITA" : "NEXT SITE VISIT"}</span><button onClick={() => onView("calendar")}>{es ? "Calendario" : "Calendar"} <ChevronRight /></button></header>
          {next ? <div><small>{formatDate(next.preferredAt!, es)}</small><h2>{next.customerName}</h2><p>{next.service} · {next.address}</p><span className={`os-status ${next.status}`}>{statusLabel(next.status, es)}</span></div> : <Empty es={es} text={es ? "No hay citas próximas." : "No upcoming bookings."} />}
        </article>
        <article className="os-panel os-pipeline">
          <header><span>{es ? "FLUJO DE PROSPECTOS" : "LEAD PIPELINE"}</span><button onClick={() => onView("bookings")}>{es ? "Abrir" : "Open"} <ChevronRight /></button></header>
          <div>
            {bookingStatuses.slice(0, 4).map((status) => {
              const total = data.bookings.filter((item) => item.status === status).length;
              return <span key={status}><i style={{ width: `${Math.max(8, total * 24)}%` }} /><b>{statusLabel(status, es)}</b><small>{total}</small></span>;
            })}
          </div>
        </article>
        <article className="os-panel os-recent">
          <header><span>{es ? "ACTIVIDAD RECIENTE" : "RECENT ACTIVITY"}</span></header>
          {data.bookings.slice(0, 4).map((booking) => <button onClick={() => onView("bookings")} key={booking.id}><span>{booking.customerName.slice(0, 2).toUpperCase()}</span><div><b>{booking.customerName}</b><small>{booking.service} · {relativeDate(booking.createdAt, es)}</small></div><i className={`os-status ${booking.status}`}>{statusLabel(booking.status, es)}</i></button>)}
        </article>
      </section>
    </>
  );
}

function Bookings({
  bookings,
  es,
  search,
  setSearch,
  updateBooking,
}: {
  bookings: DashboardBooking[];
  es: boolean;
  search: string;
  setSearch: (value: string) => void;
  updateBooking: (id: string, status: BookingStatus) => void;
}) {
  const [selected, setSelected] = useState<DashboardBooking | null>(bookings[0] ?? null);
  const filtered = bookings.filter((booking) =>
    `${booking.customerName} ${booking.email} ${booking.phone} ${booking.service}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageTitle eyebrow={es ? "PROSPECTOS Y CITAS" : "LEADS & APPOINTMENTS"} title={es ? "Reservas" : "Bookings"} body={es ? "Califica solicitudes y administra cada cita." : "Qualify requests and manage every appointment."} />
      <SearchBar value={search} setValue={setSearch} placeholder={es ? "Buscar cliente, servicio o teléfono" : "Search customer, service, or phone"} />
      <section className="os-split-list">
        <div className="os-list">
          {filtered.length ? filtered.map((booking) => (
            <button className={selected?.id === booking.id ? "active" : ""} onClick={() => setSelected(booking)} key={booking.id}>
              <span>{booking.customerName.slice(0, 2).toUpperCase()}</span>
              <div><b>{booking.customerName}</b><small>{booking.service} · {relativeDate(booking.createdAt, es)}</small></div>
              <i className={`os-status ${booking.status}`}>{statusLabel(booking.status, es)}</i>
            </button>
          )) : <Empty es={es} text={es ? "No hay reservas que coincidan." : "No matching bookings."} />}
        </div>
        <article className="os-detail-panel">
          {selected ? <>
            <header><div><span>{es ? "SOLICITUD" : "REQUEST"}</span><h2>{selected.customerName}</h2></div><select value={selected.status} onChange={(event) => { const status = event.target.value as BookingStatus; setSelected({ ...selected, status }); updateBooking(selected.id, status); }}>{bookingStatuses.map((status) => <option value={status} key={status}>{statusLabel(status, es)}</option>)}</select></header>
            <dl><div><dt>{es ? "Servicio" : "Service"}</dt><dd>{selected.service}</dd></div><div><dt>{es ? "Horario preferido" : "Preferred time"}</dt><dd>{selected.preferredAt ? formatDate(selected.preferredAt, es) : "—"}</dd></div><div><dt>{es ? "Dirección" : "Address"}</dt><dd>{selected.address}</dd></div><div><dt>{es ? "Contacto" : "Contact"}</dt><dd><a href={`tel:${selected.phone}`}>{selected.phone}</a><a href={`mailto:${selected.email}`}>{selected.email}</a></dd></div></dl>
            <section><span>{es ? "DETALLES DEL PROYECTO" : "PROJECT DETAILS"}</span><p>{selected.description}</p></section>
          </> : <Empty es={es} text={es ? "Selecciona una reserva." : "Select a booking."} />}
        </article>
      </section>
    </>
  );
}

function Customers({ data, es, search, setSearch }: { data: DashboardData; es: boolean; search: string; setSearch: (value: string) => void }) {
  const customers = data.customers.filter((customer) => `${customer.name} ${customer.email} ${customer.phone}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <PageTitle eyebrow={es ? "DIRECTORIO" : "CUSTOMER DIRECTORY"} title={es ? "Clientes" : "Customers"} body={es ? "Cada contacto y su actividad de reservas." : "Every contact and their booking activity."} />
      <SearchBar value={search} setValue={setSearch} placeholder={es ? "Buscar clientes" : "Search customers"} />
      <div className="os-table-wrap"><table className="os-table"><thead><tr><th>{es ? "Cliente" : "Customer"}</th><th>{es ? "Contacto" : "Contact"}</th><th>{es ? "Reservas" : "Bookings"}</th><th>{es ? "Estado" : "Status"}</th><th>{es ? "Actividad" : "Activity"}</th></tr></thead><tbody>{customers.map((customer) => <tr key={customer.id}><td><b>{customer.name}</b></td><td><a href={`mailto:${customer.email}`}>{customer.email}</a><small>{customer.phone}</small></td><td>{customer.bookingCount}</td><td><span className="os-status qualified">{customer.status}</span></td><td>{relativeDate(customer.lastActivity, es)}</td></tr>)}</tbody></table>{!customers.length && <Empty es={es} text={es ? "Todavía no hay clientes." : "No customers yet."} />}</div>
    </>
  );
}

function CalendarView({ bookings, es }: { bookings: DashboardBooking[]; es: boolean }) {
  const scheduled = bookings.filter((item) => item.preferredAt && !["cancelled", "completed"].includes(item.status)).sort((a, b) => +new Date(a.preferredAt!) - +new Date(b.preferredAt!));
  return (
    <>
      <PageTitle eyebrow={es ? "AGENDA DE VISITAS" : "SITE VISIT SCHEDULE"} title={es ? "Calendario" : "Calendar"} body={es ? "La agenda interna permanece disponible aunque desconectes Google." : "Your internal schedule remains available even when Google is disconnected."} />
      <section className="os-calendar">
        <header>{Array.from({ length: 7 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() + index); return <div key={date.toISOString()}><small>{date.toLocaleDateString(es ? "es-US" : "en-US", { weekday: "short" })}</small><b>{date.getDate()}</b></div>; })}</header>
        <div>{scheduled.length ? scheduled.map((booking) => <article key={booking.id}><time>{new Date(booking.preferredAt!).toLocaleTimeString(es ? "es-US" : "en-US", { hour: "numeric", minute: "2-digit" })}</time><span><b>{booking.customerName}</b><small>{booking.service} · {booking.address}</small></span><i className={`os-status ${booking.status}`}>{statusLabel(booking.status, es)}</i></article>) : <Empty es={es} text={es ? "No hay citas programadas." : "No scheduled appointments."} />}</div>
      </section>
    </>
  );
}

function Invoices({
  invoices,
  es,
  busy,
  onCreate,
  onStatus,
  onSend,
  onCopy,
  demo,
}: {
  invoices: DashboardInvoice[];
  es: boolean;
  busy: boolean;
  onCreate: () => void;
  onStatus: (id: string, status: InvoiceStatus) => void;
  onSend: (invoice: DashboardInvoice) => void;
  onCopy: (value: string) => void;
  demo: boolean;
}) {
  return (
    <>
      <div className="os-page-heading"><PageTitle eyebrow={es ? "COTIZA Y COBRA" : "QUOTE & COLLECT"} title={es ? "Facturas" : "Invoices"} body={es ? "Envía una factura con tu marca y tu propio enlace de pago." : "Send a branded invoice with your own payment link."} /><button onClick={onCreate}><Plus />{es ? "Nueva factura" : "New invoice"}</button></div>
      <div className="os-table-wrap"><table className="os-table"><thead><tr><th>{es ? "Factura" : "Invoice"}</th><th>{es ? "Cliente" : "Customer"}</th><th>{es ? "Total" : "Total"}</th><th>{es ? "Vence" : "Due"}</th><th>{es ? "Estado" : "Status"}</th><th>{es ? "Acciones" : "Actions"}</th></tr></thead><tbody>{invoices.map((invoice) => <tr key={invoice.id}><td><b>{invoice.number}</b><small>{relativeDate(invoice.createdAt, es)}</small></td><td>{invoice.customerName}<small>{invoice.customerEmail}</small></td><td><b>{money(invoice.totalCents)}</b></td><td>{invoice.dueAt ? new Date(`${invoice.dueAt}T12:00:00`).toLocaleDateString(es ? "es-US" : "en-US") : "—"}</td><td><select className={`os-status ${invoice.status}`} value={invoice.status} onChange={(event) => onStatus(invoice.id, event.target.value as InvoiceStatus)}>{invoiceStatuses.map((status) => <option value={status} key={status}>{statusLabel(status, es)}</option>)}</select></td><td><div className="os-row-actions"><button disabled={busy} onClick={() => onSend(invoice)} aria-label={es ? "Enviar factura" : "Send invoice"}><Send /></button><button disabled={demo} onClick={() => onCopy(`${window.location.origin}/invoice/${invoice.publicToken}`)} aria-label={es ? "Copiar enlace" : "Copy link"}><Copy /></button>{demo ? <button disabled aria-label={es ? "Vista disponible al iniciar sesión" : "Preview available after sign in"}><ExternalLink /></button> : <Link href={`/invoice/${invoice.publicToken}`} target="_blank" aria-label={es ? "Ver factura" : "View invoice"}><ExternalLink /></Link>}</div></td></tr>)}</tbody></table>{!invoices.length && <Empty es={es} text={es ? "Crea tu primera factura." : "Create your first invoice."} />}</div>
    </>
  );
}

function WebsiteSettings({ data, es, demo, onSaved }: { data: DashboardData; es: boolean; demo: boolean; onSaved: (settings: DashboardData["settings"]) => void }) {
  const [settings, setSettings] = useState(data.settings);
  const [saving, setSaving] = useState(false);
  const publicUrl = settings.customDomain ? `https://${settings.customDomain}` : settings.websiteSlug ? `${typeof window === "undefined" ? "" : window.location.origin}/b/${settings.websiteSlug}` : "";
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    if (!demo) {
      const result = await callPortal({ action: "save_settings", ...settings });
      if (!result.ok) { setSaving(false); return; }
    }
    setSaving(false);
    onSaved(settings);
  };
  return (
    <>
      <PageTitle eyebrow={es ? "CONTROL DE TU PRESENCIA" : "WEBSITE CONTROL"} title={es ? "Sitio web" : "Website"} body={es ? "Actualiza la información que impulsa tu página y tus facturas." : "Update the information that powers your website and invoices."} />
      <section className="os-settings-grid">
        <article className="os-site-card"><header><span><i />{settings.websiteStatus.toUpperCase()}</span>{publicUrl && <a href={publicUrl} target="_blank">{es ? "Abrir sitio" : "Open website"} <ArrowUpRight /></a>}</header><div style={{ background: `radial-gradient(circle at 85% 15%,${settings.primaryColor}33,transparent 34%),#091316` }}><small>{settings.businessName}</small><h2>{es ? "Solicita una cotización." : "Request an estimate."}</h2><p>{es ? "Servicios, proyectos y reservas en un solo lugar." : "Services, projects, and booking in one place."}</p><button style={{ background: settings.primaryColor }}>{es ? "Reservar visita" : "Book a visit"}</button></div><footer>{publicUrl || (es ? "Se genera después del onboarding" : "Generated after onboarding")}</footer></article>
        <form className="os-settings-form" onSubmit={submit}><div className="os-form-grid"><Field label={es ? "Empresa" : "Business name"}><input value={settings.businessName} onChange={(event) => setSettings({ ...settings, businessName: event.target.value })} /></Field><Field label={es ? "Dueño" : "Owner"}><input value={settings.ownerName} onChange={(event) => setSettings({ ...settings, ownerName: event.target.value })} /></Field><Field label="Email"><input type="email" value={settings.email} onChange={(event) => setSettings({ ...settings, email: event.target.value })} /></Field><Field label={es ? "Teléfono" : "Phone"}><input value={settings.phone} onChange={(event) => setSettings({ ...settings, phone: event.target.value })} /></Field><Field label="WhatsApp"><input value={settings.whatsapp} onChange={(event) => setSettings({ ...settings, whatsapp: event.target.value })} /></Field><Field label={es ? "Color principal" : "Primary color"}><input type="color" value={settings.primaryColor} onChange={(event) => setSettings({ ...settings, primaryColor: event.target.value })} /></Field><Field label={es ? "Proveedor de pago" : "Payment provider"}><input placeholder="Square, PayPal, Stripe…" value={settings.paymentProvider} onChange={(event) => setSettings({ ...settings, paymentProvider: event.target.value })} /></Field><Field label={es ? "Enlace de pago" : "Payment link"}><input type="url" placeholder="https://" value={settings.paymentUrl} onChange={(event) => setSettings({ ...settings, paymentUrl: event.target.value })} /></Field></div><button disabled={saving}>{saving ? (es ? "Guardando…" : "Saving…") : (es ? "Guardar cambios" : "Save changes")}</button></form>
      </section>
    </>
  );
}

function Connections({
  data,
  es,
  onView,
}: {
  data: DashboardData;
  es: boolean;
  onView: (view: DashboardView) => void;
}) {
  const connected = data.settings.calendarStatus === "connected";
  return (
    <>
      <PageTitle eyebrow={es ? "TUS HERRAMIENTAS" : "YOUR TOOLS"} title={es ? "Conexiones" : "Connections"} body={es ? "Booking OS almacena la operación; tus proveedores manejan calendario, email y pagos." : "Booking OS stores the operation; your providers handle calendar, email, and payments."} />
      <section className="os-connection-grid">
        <article><CalendarDays /><span className={connected ? "connected" : ""}>{connected ? (es ? "CONECTADO" : "CONNECTED") : (es ? "NO CONECTADO" : "NOT CONNECTED")}</span><h2>Google Calendar</h2><p>{es ? "Consulta horarios ocupados y agrega citas confirmadas a tu calendario." : "Check busy times and add confirmed appointments to your calendar."}</p><Link href="/book?type=calendar">{connected ? (es ? "Administrar conexión" : "Manage connection") : (es ? "Solicitar conexión" : "Request connection")} <ArrowUpRight /></Link></article>
        <article><CircleDollarSign /><span className={data.settings.paymentUrl ? "connected" : ""}>{data.settings.paymentUrl ? (es ? "CONFIGURADO" : "CONFIGURED") : (es ? "FALTA ENLACE" : "LINK NEEDED")}</span><h2>{data.settings.paymentProvider || (es ? "Proveedor de pago" : "Payment provider")}</h2><p>{es ? "El dinero va directamente al proveedor del contratista; Booking OS no retiene fondos." : "Money goes directly to the contractor's provider; Booking OS does not hold funds."}</p><button onClick={() => onView("website")}>{es ? "Configurar en Sitio web" : "Configure in Website"}</button></article>
        <article><Send /><span>{es ? "PROVEEDOR REQUERIDO" : "PROVIDER REQUIRED"}</span><h2>{es ? "Entrega de email" : "Email delivery"}</h2><p>{es ? "Activa confirmaciones y envío de facturas conectando el proveedor de Booking OS." : "Enable confirmations and invoice sending by connecting the Booking OS email provider."}</p><Link href="/book?type=email">{es ? "Solicitar configuración" : "Request setup"} <ArrowUpRight /></Link></article>
      </section>
    </>
  );
}

function InvoiceComposer({ data, es, demo, onClose, onCreated }: { data: DashboardData; es: boolean; demo: boolean; onClose: () => void; onCreated: (invoice: DashboardInvoice) => void }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);
  const [tax, setTax] = useState(0);
  const subtotalCents = Math.round(quantity * unitPrice * 100);
  const taxCents = Math.round(subtotalCents * (tax / 100));
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      action: "create_invoice",
      customerName: String(form.get("customerName")),
      customerEmail: String(form.get("customerEmail")),
      dueAt: String(form.get("dueAt")) || null,
      notes: String(form.get("notes")),
      paymentUrl: String(form.get("paymentUrl")) || null,
      taxPercent: tax,
      items: [{ description: String(form.get("description")), quantity, unitPriceCents: Math.round(unitPrice * 100) }],
    };
    if (demo) {
      const demoSequence = data.invoices.length + 1;
      onCreated({
        id: `demo-${demoSequence}`,
        number: `INV-DEMO-${String(demoSequence).padStart(3, "0")}`,
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        status: "draft",
        subtotalCents,
        taxCents,
        totalCents: subtotalCents + taxCents,
        dueAt: payload.dueAt,
        paymentUrl: payload.paymentUrl,
        publicToken: `demo-${demoSequence}`,
        createdAt: new Date().toISOString(),
        items: payload.items,
      });
      return;
    }
    const result = await callPortal(payload);
    setSaving(false);
    if (!result.ok || !result.invoice) {
      setError(result.error || (es ? "No se pudo crear la factura." : "The invoice could not be created."));
      return;
    }
    onCreated(result.invoice as DashboardInvoice);
  };
  return <div className="os-modal" role="dialog" aria-modal="true" aria-labelledby="invoice-title"><button className="os-modal-scrim" onClick={onClose} aria-label={es ? "Cerrar" : "Close"} /><form onSubmit={submit}><header><div><span>{es ? "NUEVA FACTURA" : "NEW INVOICE"}</span><h2 id="invoice-title">{es ? "Crea y envía." : "Create and send."}</h2></div><button type="button" onClick={onClose}><X /></button></header><div className="os-form-grid"><Field label={es ? "Cliente" : "Customer"}><input name="customerName" required list="customer-list" /><datalist id="customer-list">{data.customers.map((customer) => <option value={customer.name} key={customer.id} />)}</datalist></Field><Field label="Email"><input name="customerEmail" type="email" required /></Field><Field label={es ? "Descripción" : "Description"}><input name="description" required placeholder={es ? "Depósito del proyecto" : "Project deposit"} /></Field><Field label={es ? "Fecha límite" : "Due date"}><input name="dueAt" type="date" /></Field><Field label={es ? "Cantidad" : "Quantity"}><input type="number" min="0.01" step="0.01" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} /></Field><Field label={es ? "Precio unitario" : "Unit price"}><input type="number" min="0" step="0.01" value={unitPrice} onChange={(event) => setUnitPrice(Number(event.target.value))} /></Field><Field label={es ? "Impuesto %" : "Tax %"}><input type="number" min="0" max="100" step="0.01" value={tax} onChange={(event) => setTax(Number(event.target.value))} /></Field><Field label={es ? "Enlace de pago" : "Payment link"}><input name="paymentUrl" type="url" defaultValue={data.settings.paymentUrl} placeholder="https://" /></Field></div><Field label={es ? "Notas" : "Notes"}><textarea name="notes" /></Field><div className="os-invoice-total"><span>{es ? "Subtotal" : "Subtotal"}<b>{money(subtotalCents)}</b></span><span>{es ? "Impuesto" : "Tax"}<b>{money(taxCents)}</b></span><span>{es ? "Total" : "Total"}<b>{money(subtotalCents + taxCents)}</b></span></div>{error && <p className="form-error">{error}</p>}<footer><button type="button" onClick={onClose}>{es ? "Cancelar" : "Cancel"}</button><button disabled={saving || subtotalCents <= 0}><FileText />{saving ? (es ? "Creando…" : "Creating…") : (es ? "Crear factura" : "Create invoice")}</button></footer></form></div>;
}

function PageTitle({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return <div className="os-title"><span>{eyebrow}</span><h1>{title}</h1><p>{body}</p></div>;
}

function SearchBar({ value, setValue, placeholder }: { value: string; setValue: (value: string) => void; placeholder: string }) {
  return <label className="os-search"><Search /><input value={value} onChange={(event) => setValue(event.target.value)} placeholder={placeholder} /></label>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="os-field"><span>{label}</span>{children}</label>;
}

function Empty({ text }: { es: boolean; text: string }) {
  return <div className="os-empty"><Inbox /><span>{text}</span></div>;
}

function money(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);
}

function statusLabel(status: string, es: boolean) {
  const labels: Record<string, [string, string]> = {
    requested: ["Requested", "Solicitado"],
    qualified: ["Qualified", "Calificado"],
    confirmed: ["Confirmed", "Confirmado"],
    completed: ["Completed", "Completado"],
    cancelled: ["Cancelled", "Cancelado"],
    draft: ["Draft", "Borrador"],
    sent: ["Sent", "Enviada"],
    viewed: ["Viewed", "Vista"],
    deposit_requested: ["Deposit requested", "Depósito solicitado"],
    paid: ["Paid", "Pagada"],
    overdue: ["Overdue", "Vencida"],
  };
  return labels[status]?.[es ? 1 : 0] ?? status.replaceAll("_", " ");
}

function formatDate(value: string, es: boolean) {
  return new Date(value).toLocaleString(es ? "es-US" : "en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function relativeDate(value: string, es: boolean) {
  const days = Math.max(0, Math.floor((Date.now() - +new Date(value)) / 86400000));
  if (days === 0) return es ? "Hoy" : "Today";
  if (days === 1) return es ? "Ayer" : "Yesterday";
  return es ? `Hace ${days} días` : `${days} days ago`;
}

async function callPortal(payload: Record<string, unknown>) {
  try {
    const response = await fetch("/api/portal", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    return { ok: response.ok, ...result };
  } catch {
    return { ok: false, error: "The workspace could not be reached." };
  }
}
