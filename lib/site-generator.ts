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
  const description = escapeHtml(input.description || template.subheadline[input.locale]);
  const hero = escapeHtml(input.heroImage || template.heroImage);
  const accent = safeHex(input.primaryColor, template.accent);
  const background = safeHex(input.secondaryColor, template.background);
  const services = (input.services.length ? input.services : [
    es ? "Servicio principal" : "Primary service",
    es ? "Servicio adicional" : "Additional service",
    es ? "Consulta" : "Consultation",
  ]).slice(0, 6);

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
    .contact{background:#07100d;color:#fff;display:grid;grid-template-columns:1fr 1fr;gap:70px}.contact form{display:grid;gap:12px}.contact input,.contact textarea{width:100%;padding:15px;border:1px solid #2b3a35;background:#0d1915;color:#fff}.contact textarea{min-height:130px}.contact button{border:0;cursor:pointer}.contact p{color:#8fa098;line-height:1.7}
    footer{padding:40px clamp(20px,5vw,80px);background:#040908;color:#829089;display:flex;justify-content:space-between;gap:20px;font-size:11px}
    @media(max-width:760px){nav div{display:none}.hero{min-height:650px;background:linear-gradient(180deg,rgba(4,9,8,.35),rgba(4,9,8,.94) 75%),url("${hero}") 70% center/cover;align-items:flex-end}.hero h1{font-size:58px}.actions{align-items:stretch;flex-direction:column}.grid,.proof,.contact{grid-template-columns:1fr}.grid article{border-right:0;border-bottom:1px solid var(--line)}.proof figure{min-height:360px}section{padding:80px 20px}footer{flex-direction:column}}
  </style>
</head>
<body>
  <nav><strong>${business}</strong><div><a href="#services">${es ? "Servicios" : "Services"}</a><a href="#about">${es ? "Nosotros" : "About"}</a><a href="#contact">${es ? "Contacto" : "Contact"}</a></div><a class="cta" href="#contact">${escapeHtml(template.cta[input.locale])}</a></nav>
  <main>
    <header class="hero"><div><span class="eyebrow">${escapeHtml(template.categoryName[input.locale])} · ${escapeHtml(template.name[input.locale])}</span><h1>${escapeHtml(template.headline[input.locale])}</h1><p>${description}</p><div class="actions"><a class="cta" href="#contact">${escapeHtml(template.cta[input.locale])} →</a>${phone ? `<a href="tel:${phone}">${phone}</a>` : ""}</div></div></header>
    <section class="services" id="services"><header><span class="eyebrow">01 · ${es ? "LO QUE HACEMOS" : "WHAT WE DO"}</span><h2>${es ? "Servicios claros. Siguiente paso simple." : "Clear services. One simple next step."}</h2></header><div class="grid">${services.map((service, index) => `<article><small>0${index + 1}</small><h3>${escapeHtml(service)}</h3><p>${es ? "Personaliza esta descripción con el resultado que entregas." : "Customize this description with the result you deliver."}</p></article>`).join("")}</div></section>
    <section class="proof" id="about"><figure role="img" aria-label="${es ? "Imagen de la empresa" : "Business image"}"></figure><div><span class="eyebrow">02 · ${es ? "TU REPUTACIÓN" : "YOUR REPUTATION"}</span><h2>${es ? "Hecho para generar confianza." : "Built to earn trust."}</h2><p>${description}</p><a class="cta" href="#contact">${escapeHtml(template.cta[input.locale])} →</a></div></section>
    <section class="contact" id="contact"><div><span class="eyebrow">03 · ${es ? "COMENCEMOS" : "LET'S BEGIN"}</span><h2>${es ? "Cuéntanos qué necesitas." : "Tell us what you need."}</h2><p>${email}${phone ? ` · ${phone}` : ""}</p></div><form action="mailto:${email}" method="post" enctype="text/plain"><input name="name" required placeholder="${es ? "Nombre" : "Name"}"><input type="email" name="email" required placeholder="Email"><textarea name="message" required placeholder="${es ? "¿Cómo podemos ayudarte?" : "How can we help?"}"></textarea><button class="cta" type="submit">${es ? "Enviar solicitud" : "Send request"} →</button></form></section>
  </main>
  <footer><strong>${business}</strong><span>${es ? "Sitio generado por Booking OS de SEAINT." : "Website generated by Booking OS by SEAINT."}</span></footer>
</body>
</html>`;
}
