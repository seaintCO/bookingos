import "server-only";
import { templateBySlug, type PlatformLocale } from "@/lib/platform";

export type GeneratedSiteInput = {
  template: string;
  locale: PlatformLocale;
  business: string;
  description?: string;
  email: string;
  phone?: string;
  services: string[];
  primaryColor?: string;
  secondaryColor?: string;
  heroImage?: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] ?? character);
}

function safeHex(value: string | undefined, fallback: string) {
  return value && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

export function generateStandaloneSite(input: GeneratedSiteInput) {
  const template = templateBySlug(input.template) ?? templateBySlug("contractor-modern")!;
  const es = input.locale === "es";
  const business = escapeHtml(input.business || (es ? "Tu Empresa" : "Your Company"));
  const email = escapeHtml(input.email);
  const phone = escapeHtml(input.phone || "");
  const phoneHref = (input.phone || "").replace(/[^\d+]/g, "");
  const description = escapeHtml(input.description || template.subheadline[input.locale]);
  const hero = escapeHtml(input.heroImage || template.heroImage);
  const accent = safeHex(input.primaryColor, template.accent);
  const background = safeHex(input.secondaryColor, template.background);
  const services = (input.services.length ? input.services : [
    es ? "Servicio principal" : "Primary service",
    es ? "Servicio adicional" : "Additional service",
    es ? "Consulta" : "Consultation",
  ]).slice(0, 6);
  const contactActions = [
    phoneHref ? `<a href="tel:${phoneHref}"><b>${es ? "Llamar" : "Call"}</b><small>${phone}</small></a>` : "",
    phoneHref ? `<a href="sms:${phoneHref}"><b>${es ? "Texto" : "Text"}</b><small>${es ? "Enviar mensaje" : "Send a message"}</small></a>` : "",
    `<a href="#booking-form"><b>${es ? "Reservar" : "Book"}</b><small>${es ? "Enviar solicitud" : "Send a request"}</small></a>`,
    `<a href="mailto:${email}"><b>Email</b><small>${email}</small></a>`,
  ].filter(Boolean).join("");

  return `<!doctype html>
<html lang="${input.locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${description}">
  <title>${business}</title>
  <style>
    :root{--accent:${accent};--ink:${background};--paper:#f5f7f5;--line:rgba(255,255,255,.18)}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:#101512;font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}
    nav{height:82px;padding:0 clamp(20px,5vw,80px);display:flex;align-items:center;justify-content:space-between;background:#fff;border-bottom:1px solid #dfe5e1;position:sticky;top:0;z-index:10}nav div{display:flex;gap:24px;font-size:12px}.cta{min-height:46px;padding:0 20px;background:var(--accent);color:#07100d;display:inline-flex;align-items:center;justify-content:center;font-weight:800}
    .hero{min-height:760px;padding:clamp(90px,12vw,170px) clamp(20px,5vw,80px);color:#fff;background:linear-gradient(90deg,rgba(4,9,8,.92) 0%,rgba(4,9,8,.65) 44%,rgba(4,9,8,.08) 78%),url("${hero}") center/cover;display:flex;align-items:center}.hero>div{max-width:850px}.eyebrow{color:var(--accent);font:700 11px ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase}.hero h1{max-width:800px;margin:24px 0;font-size:clamp(58px,8vw,118px);line-height:.86;letter-spacing:-.075em}.hero p{max-width:620px;font-size:17px;line-height:1.7;color:rgba(255,255,255,.78)}.actions{display:flex;gap:12px;margin-top:30px}.actions a:last-child{padding:14px 4px;border-bottom:1px solid rgba(255,255,255,.5)}
    section{padding:110px clamp(20px,5vw,80px)}section header{max-width:850px}h2{margin:16px 0;font-size:clamp(45px,6vw,82px);line-height:.95;letter-spacing:-.06em}.services{background:var(--ink);color:#fff}.grid{display:grid;grid-template-columns:repeat(3,1fr);margin-top:50px;border:1px solid var(--line)}.grid article{min-height:260px;padding:28px;border-right:1px solid var(--line);display:flex;flex-direction:column}.grid article:last-child{border:0}.grid small{color:var(--accent);font:11px ui-monospace,monospace}.grid h3{margin-top:auto;font-size:25px}.grid p{color:rgba(255,255,255,.62);line-height:1.7}
    .proof{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.proof figure{min-height:520px;margin:0;background:url("${hero}") 70% center/cover}.proof p{color:#647069;font-size:16px;line-height:1.8}
    .contact{background:#07100d;color:#fff;display:grid;grid-template-columns:.8fr 1.2fr;gap:70px}.quick-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:28px}.quick-actions a{min-height:84px;padding:15px;border:1px solid #2b3a35;background:#0d1915;display:flex;justify-content:center;flex-direction:column}.quick-actions b{color:var(--accent);font-size:12px}.quick-actions small{max-width:190px;margin-top:6px;color:#8fa098;overflow:hidden;text-overflow:ellipsis}.contact form{display:grid;grid-template-columns:1fr 1fr;gap:12px}.contact label{display:flex;flex-direction:column;gap:7px;color:#b7c5bf;font-size:11px}.contact label.wide,.contact button{grid-column:1/-1}.contact input,.contact select,.contact textarea{width:100%;min-height:48px;padding:15px;border:1px solid #2b3a35;background:#0d1915;color:#fff}.contact textarea{min-height:130px}.contact button{border:0;cursor:pointer}.contact p{color:#8fa098;line-height:1.7}.mobile-actions{display:none}
    footer{padding:40px clamp(20px,5vw,80px);background:#040908;color:#829089;display:flex;justify-content:space-between;gap:20px;font-size:11px}
    @media(max-width:760px){body{padding-bottom:66px}nav div{display:none}.hero{min-height:650px;background:linear-gradient(180deg,rgba(4,9,8,.35),rgba(4,9,8,.94) 75%),url("${hero}") 70% center/cover;align-items:flex-end}.hero h1{font-size:58px}.actions{align-items:stretch;flex-direction:column}.grid,.proof,.contact{grid-template-columns:1fr}.grid article{border-right:0;border-bottom:1px solid var(--line)}.proof figure{min-height:360px}.quick-actions,.contact form{grid-template-columns:1fr}section{padding:80px 20px}footer{flex-direction:column}.mobile-actions{height:66px;padding:0 8px;background:#07100d;color:#fff;display:grid;grid-template-columns:repeat(4,1fr);position:fixed;left:0;right:0;bottom:0;z-index:20;box-shadow:0 -12px 35px rgba(0,0,0,.2)}.mobile-actions a{display:flex;align-items:center;justify-content:center;border-right:1px solid #26332e;color:#dbe7e1;font-size:10px}.mobile-actions a:last-child{border:0}}
  </style>
</head>
<body>
  <nav><a href="#home"><strong>${business}</strong></a><div><a href="#home">${es ? "Inicio" : "Home"}</a><a href="#services">${es ? "Servicios" : "Services"}</a><a href="#work">${es ? "Trabajo" : "Work"}</a><a href="#contact">${es ? "Contacto" : "Contact"}</a></div><a class="cta" href="#booking-form">${es ? "Reservar" : "Book"}</a></nav>
  <main>
    <header class="hero" id="home"><div><span class="eyebrow">01 · ${escapeHtml(template.categoryName[input.locale])} · ${escapeHtml(template.name[input.locale])}</span><h1>${escapeHtml(template.headline[input.locale])}</h1><p>${description}</p><div class="actions"><a class="cta" href="#booking-form">${es ? "Solicitar reserva" : "Request a booking"} →</a>${phoneHref ? `<a href="tel:${phoneHref}">${phone}</a>` : ""}</div></div></header>
    <section class="services" id="services"><header><span class="eyebrow">02 · ${es ? "LO QUE HACEMOS" : "WHAT WE DO"}</span><h2>${es ? "Servicios claros. Siguiente paso simple." : "Clear services. One simple next step."}</h2></header><div class="grid">${services.map((service, index) => `<article><small>0${index + 1}</small><h3>${escapeHtml(service)}</h3><p>${es ? "Personaliza esta descripción con el resultado que entregas." : "Customize this description with the result you deliver."}</p></article>`).join("")}</div></section>
    <section class="proof" id="work"><figure role="img" aria-label="${es ? "Imagen del trabajo" : "Work image"}"></figure><div><span class="eyebrow">03 · ${es ? "TRABAJO Y CONFIANZA" : "WORK AND TRUST"}</span><h2>${es ? "Hecho para generar confianza." : "Built to earn trust."}</h2><p>${description}</p><a class="cta" href="#booking-form">${es ? "Solicitar reserva" : "Request a booking"} →</a></div></section>
    <section class="contact" id="contact"><div><span class="eyebrow">04 · ${es ? "CONTACTO Y RESERVA" : "CONTACT AND BOOKING"}</span><h2>${es ? "Llama, escribe o solicita una reserva." : "Call, text, or request a booking."}</h2><p>${es ? "Elige la forma más fácil de comunicarte." : "Choose the easiest way to connect."}</p><div class="quick-actions">${contactActions}</div></div><form id="booking-form" action="mailto:${email}" method="post" enctype="text/plain"><label>${es ? "Nombre" : "Name"}<input name="name" required></label><label>${es ? "Teléfono" : "Phone"}<input type="tel" name="phone" required></label><label>Email<input type="email" name="email" required></label><label>${es ? "Cómo responder" : "How should we respond?"}<select name="preferred_contact"><option>${es ? "Mensaje de texto" : "Text message"}</option><option>${es ? "Llamada" : "Phone call"}</option><option>Email</option></select></label><label class="wide">${es ? "Servicio" : "Service"}<select name="service">${services.map((service) => `<option>${escapeHtml(service)}</option>`).join("")}</select></label><label class="wide">${es ? "¿Qué necesitas y cuándo?" : "What do you need, and when?"}<textarea name="message" required></textarea></label><button class="cta" type="submit">${es ? "Enviar solicitud de reserva" : "Send booking request"} →</button></form></section>
  </main>
  <div class="mobile-actions">${phoneHref ? `<a href="tel:${phoneHref}">${es ? "Llamar" : "Call"}</a><a href="sms:${phoneHref}">${es ? "Texto" : "Text"}</a>` : `<a href="#booking-form">${es ? "Contacto" : "Contact"}</a><a href="#booking-form">${es ? "Solicitud" : "Request"}</a>`}<a href="#booking-form">${es ? "Reservar" : "Book"}</a><a href="mailto:${email}">Email</a></div>
  <footer><strong>${business}</strong><span>${es ? "Sitio generado por Booking OS de SEAINT." : "Website generated by Booking OS by SEAINT."}</span></footer>
</body>
</html>`;
}
