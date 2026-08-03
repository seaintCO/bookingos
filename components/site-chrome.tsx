"use client";

import Link from "next/link";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { LanguageToggle, useLocale } from "@/components/locale-provider";
import { BookingLink, bookingLinkProps } from "@/components/ui/premium-cta";
import { AutnmousShell } from "@/components/autnmous/shell";

export function Brand({showMark=false}:{showMark?:boolean}) {
  return (
    <Link href="/" className="brand" aria-label="AUTNMOUS home">
      {showMark&&<span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>}
      <span><b>AUTNMOUS</b><small>BY SEAINT INTELLIGENCE</small></span>
    </Link>
  );
}

export function Header() {
  const {dictionary}=useLocale(); const t=dictionary.nav;
  const [open, setOpen] = useState(false);
  const links = [
    [dictionary.nav.enterprise === "Empresarial" ? "Inicio" : "Home", "/"], [dictionary.nav.enterprise === "Empresarial" ? "Precios" : "Pricing", "/pricing"], [dictionary.nav.enterprise==='Empresarial'?"Oficina":"Office", "/office"],
    ["iALMA", "/ialma"], [t.marketplace, "/marketplace"], [t.enterprise, "/enterprise"],
  ];
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand />
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <LanguageToggle className="header-language"/>
        <div className="nav-actions">
          <LanguageToggle/>
          <BookingLink className="premium-cta-compact" ariaLabel={t.call}>{t.call}</BookingLink>
        </div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

export function Footer() {
  const {dictionary}=useLocale(); const t=dictionary.footer;
  return (
    <footer className="footer">
      <div className="footer-grid launch-footer-grid"><div><Brand/><p>{t.intro}</p></div><div><Link href="/pricing">{dictionary.nav.enterprise === "Empresarial" ? "Precios" : "Pricing"}</Link><Link href="/templates">{dictionary.nav.enterprise === "Empresarial" ? "Diseños" : "Templates"}</Link><Link href="/office">{dictionary.nav.enterprise==='Empresarial'?'Oficina':'Office'}</Link><Link href="/ialma">iALMA</Link><a {...bookingLinkProps()} aria-label={t.call}>{t.call}</a></div><div><Link href="/privacy">{t.privacy}</Link><Link href="/terms">{t.terms}</Link><Link href="/maintenance-policy">{dictionary.nav.enterprise === "Empresarial" ? "Mantenimiento" : "Maintenance"}</Link><Link href="/domain-policy">{dictionary.nav.enterprise === "Empresarial" ? "Dominios" : "Domains"}</Link></div></div><div className="footer-bottom"><span>© 2026 SEAINT Intelligence</span><span>SEAINT Booking · An AUTNMOUS product · Powered by ALMA</span></div>
    </footer>
  );
}

export function MobileDock() {
  const {dictionary}=useLocale(); return <div className="mobile-dock"><a {...bookingLinkProps()} aria-label={dictionary.footer.dockCall}><Phone size={17}/> {dictionary.footer.dockCall}</a><Link href="/book?type=whatsapp"><MessageCircle size={17}/> WhatsApp</Link><BookingLink className="premium-cta-mobile" showArrow={false} ariaLabel={dictionary.footer.dockBook}>{dictionary.footer.dockBook}</BookingLink></div>;
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <AutnmousShell className="autnmous-legacy-page">{children}</AutnmousShell>;
}
