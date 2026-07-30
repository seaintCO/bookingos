"use client";

import { useState } from "react";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";

export function TenantContactForm({
  siteId,
  slug,
  services,
  locale,
  bookingEnabled,
}: {
  siteId: string;
  slug: string;
  services: Array<{ id: string; name: string }>;
  locale: "en" | "es";
  bookingEnabled: boolean;
}) {
  const es = locale === "es";
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const platform = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "";
  if (state === "sent") return <div className="published-form-success"><CheckCircle2 /><b>{es ? "Solicitud enviada" : "Request sent"}</b><p>{es ? "La empresa recibió tus datos de contacto." : "The business received your contact details."}</p></div>;
  return (
    <div className="published-contact-body">
      {bookingEnabled && <a className="published-booking-link" href={`${platform}/b/${slug}`}><CalendarCheck />{es ? "Ver servicios y disponibilidad" : "View services and availability"}<ArrowRight /></a>}
      <form id="inquiry-form" onSubmit={async (event) => {
        event.preventDefault();
        setState("sending");
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/site-inquiries", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            siteId,
            name: form.get("name"),
            email: form.get("email"),
            phone: form.get("phone"),
            serviceId: form.get("serviceId") || undefined,
            contactPreference: form.get("contactPreference"),
            message: form.get("message"),
            website: form.get("website"),
          }),
        });
        setState(response.ok ? "sent" : "error");
      }}>
        <label>{es ? "Nombre" : "Name"}<input name="name" autoComplete="name" required minLength={2} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>{es ? "Teléfono" : "Phone"}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={7} /></label>
        <label>{es ? "Cómo responder" : "How should we respond?"}<select name="contactPreference" defaultValue="sms"><option value="sms">{es ? "Mensaje de texto" : "Text message"}</option><option value="phone">{es ? "Llamada" : "Phone call"}</option><option value="email">Email</option></select></label>
        <label className="wide">{es ? "Servicio" : "Service"}<select name="serviceId">{services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}</select></label>
        <label className="wide">{es ? "¿Qué necesitas y cuándo?" : "What do you need, and when?"}<textarea name="message" required minLength={10} /></label>
        <input className="honeypot" tabIndex={-1} autoComplete="off" name="website" />
        {state === "error" && <p role="alert">{es ? "No se pudo enviar. Inténtalo de nuevo." : "The request could not be sent. Try again."}</p>}
        <button disabled={state === "sending"}><ArrowRight />{state === "sending" ? (es ? "Enviando…" : "Sending…") : (es ? "Enviar solicitud de reserva" : "Send booking request")}</button>
      </form>
    </div>
  );
}
