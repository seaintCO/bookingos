"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { LanguageToggle, useLocale } from "@/components/locale-provider";
import { AutnmousBrand, ProductIcon, ProductStatus } from "@/components/autnmous/product-ui";
import { BookingLink } from "@/components/ui/premium-cta";
import { autnmousApps } from "@/lib/autnmous-apps";

const productApps = autnmousApps.filter((app) => ["office", "sites", "ialma", "nocturai", "voynue"].includes(app.id));
const industryApps = autnmousApps.filter((app) => ["construction", "real-estate"].includes(app.id));

export function AutnmousHeader() {
  const { locale } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"products" | "industries" | null>(null);
  const es = locale === "es";
  const closeMenu = () => { setOpen(false); setMobilePanel(null); };

  const links = [
    { label: "ALMA", href: "/alma" },
    { label: es ? "Eventos" : "Events", href: "/events" },
    { label: es ? "Precios" : "Pricing", href: "/pricing" },
    { label: es ? "Empresa" : "Company", href: "/company" },
  ];

  return (
    <header className="autnmous-header">
      <div className="autnmous-nav-shell">
        <Link href="/" className="autnmous-home-link" aria-label="AUTNMOUS home"><AutnmousBrand /></Link>
        <nav className="autnmous-desktop-nav" aria-label={es ? "Navegación principal" : "Primary navigation"}>
          <div className="autnmous-nav-popover">
            <Link href="/apps">{es ? "Productos" : "Products"}<ChevronDown /></Link>
            <div className="autnmous-mega-menu">
              <div className="autnmous-mega-intro">
                <span>01 · ECOSYSTEM</span>
                <strong>{es ? "Sistemas que trabajan como uno." : "Systems that work as one."}</strong>
                <Link href="/apps">{es ? "Ver todos los productos" : "View all products"}<ArrowRight /></Link>
              </div>
              <div className="autnmous-mega-grid">
                {productApps.map((app) => <Link href={app.internalHref} key={app.id} style={{ "--product-accent": app.accent } as React.CSSProperties}><ProductIcon id={app.id}/><span><b>{app.name}</b><small>{app.summary[locale]}</small></span><ProductStatus status={app.availability}/></Link>)}
              </div>
            </div>
          </div>
          <div className="autnmous-nav-popover">
            <Link href="/industries">{es ? "Industrias" : "Industries"}<ChevronDown /></Link>
            <div className="autnmous-mega-menu is-industries">
              <div className="autnmous-mega-intro">
                <span>02 · INDUSTRY SYSTEMS</span>
                <strong>{es ? "Flujos creados alrededor del trabajo real." : "Workflows built around real work."}</strong>
                <Link href="/industries">{es ? "Explorar industrias" : "Explore industries"}<ArrowRight /></Link>
              </div>
              <div className="autnmous-mega-grid">
                {industryApps.map((app) => <Link href={app.internalHref} key={app.id} style={{ "--product-accent": app.accent } as React.CSSProperties}><ProductIcon id={app.id}/><span><b>{app.name}</b><small>{app.summary[locale]}</small></span><ProductStatus status={app.availability}/></Link>)}
              </div>
            </div>
          </div>
          {links.map((item) => <Link className={pathname === item.href ? "active" : ""} key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="autnmous-nav-actions">
          <LanguageToggle />
          <BookingLink className="autnmous-demo-button" ariaLabel={es ? "Agendar demo" : "Book a demo"}>{es ? "Agendar demo" : "Book a demo"}</BookingLink>
        </div>
        <div className="autnmous-mobile-actions"><LanguageToggle /><button type="button" className="autnmous-menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={es ? "Abrir menú" : "Open menu"}>{open ? <X /> : <Menu />}</button></div>
      </div>
      {open && (
        <div className="autnmous-mobile-menu">
          <button type="button" onClick={() => setMobilePanel(mobilePanel === "products" ? null : "products")}>{es ? "Productos" : "Products"}<ChevronDown /></button>
          {mobilePanel === "products" && <div>{productApps.map((app) => <Link onClick={closeMenu} key={app.id} href={app.internalHref}><ProductIcon id={app.id}/><span>{app.name}</span></Link>)}</div>}
          <button type="button" onClick={() => setMobilePanel(mobilePanel === "industries" ? null : "industries")}>{es ? "Industrias" : "Industries"}<ChevronDown /></button>
          {mobilePanel === "industries" && <div>{industryApps.map((app) => <Link onClick={closeMenu} key={app.id} href={app.internalHref}><ProductIcon id={app.id}/><span>{app.name}</span></Link>)}</div>}
          {links.map((item) => <Link onClick={closeMenu} key={item.href} href={item.href}>{item.label}</Link>)}
          <BookingLink className="autnmous-demo-button">{es ? "Agendar demo" : "Book a demo"}</BookingLink>
        </div>
      )}
    </header>
  );
}

export function AutnmousFooter() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <footer className="autnmous-footer">
      <div className="autnmous-footer-top">
        <div><AutnmousBrand/><p>{es ? "Un ecosistema modular para operar, vender y crecer con inteligencia." : "A modular ecosystem for operating, selling, and growing with intelligence."}</p></div>
        <div><b>{es ? "Productos" : "Products"}</b>{productApps.map((app) => <Link key={app.id} href={app.internalHref}>{app.name.replace("AUTNMOUS ", "")}</Link>)}</div>
        <div><b>{es ? "Industrias" : "Industries"}</b>{industryApps.map((app) => <Link key={app.id} href={app.internalHref}>{app.name.replace("AUTNMOUS ", "")}</Link>)}<Link href="/mobile">Mobile</Link></div>
        <div><b>{es ? "Empresa" : "Company"}</b><Link href="/events">{es ? "Talleres y eventos" : "Workshops & events"}</Link><Link href="/alma">ALMA</Link><Link href="/company">SEAINT Intelligence</Link><Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link><Link href="/terms">{es ? "Términos" : "Terms"}</Link></div>
      </div>
      <div className="autnmous-footer-bottom"><span>© 2026 AUTNMOUS</span><span>{es ? "Desarrollado por SEAINT Intelligence · Orquestado por ALMA" : "Developed by SEAINT Intelligence · Orchestrated by ALMA"}</span></div>
    </footer>
  );
}

export function AutnmousShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`autnmous-site ${className}`}><AutnmousHeader/><main>{children}</main><AutnmousFooter/></div>;
}
