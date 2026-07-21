"use client";

import Link from "next/link";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { LanguageToggle, useLocale } from "@/components/locale-provider";
import { BookingLink, bookingLinkProps } from "@/components/ui/premium-cta";

export function Brand({showMark=false}:{showMark?:boolean}) {
  return (
    <Link href="/" className="brand" aria-label="Booking OS home">
      {showMark&&<span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>}
      <span><b>BOOKING OS</b><small>BY SEAINT INTELLIGENCE</small></span>
    </Link>
  );
}

export function Header() {
  const {dictionary}=useLocale(); const t=dictionary.nav;
  const [open, setOpen] = useState(false);
  const links = [
    [t.product, "/#product"], [t.packages, "/#packages"], [dictionary.nav.enterprise==='Empresarial'?"Oficina":"Office", "/office"],
    [t.marketplace, "/marketplace"], [t.enterprise, "/enterprise"],
  ];
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand />
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <LanguageToggle className="mobile-language"/>
        </nav>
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
      <div className="footer-grid">
        <div><Brand showMark/><p>{t.intro}</p><span className="status"><i /> {t.status}</span></div>
        <div><b>{t.product}</b><Link href="/packages/booking-page">Booking Page</Link><Link href="/packages/business-system">{dictionary.nav.enterprise==='Empresarial'?'Sistema Empresarial':'Business System'}</Link><Link href="/enterprise">Enterprise</Link></div>
        <div><b>{t.explore}</b><Link href="/assessment">{t.assessment}</Link><Link href="/marketing">Marketplace</Link><a {...bookingLinkProps()} aria-label={t.call}>{t.call}</a></div>
        <div><b>{t.legal}</b><Link href="/legal/privacy">{t.privacy}</Link><Link href="/legal/terms">{t.terms}</Link><Link href="/legal/cancellation">{t.cancellation}</Link></div>
      </div>
      <div className="footer-bottom"><span>© 2026 SEAINT Intelligence</span><span>NASH · MIA · NY</span></div>
    </footer>
  );
}

export function MobileDock() {
  const {dictionary}=useLocale(); return <div className="mobile-dock"><a {...bookingLinkProps()} aria-label={dictionary.footer.dockCall}><Phone size={17}/> {dictionary.footer.dockCall}</a><Link href="/book?type=whatsapp"><MessageCircle size={17}/> WhatsApp</Link><BookingLink className="premium-cta-mobile" showArrow={false} ariaLabel={dictionary.footer.dockBook}>{dictionary.footer.dockBook}</BookingLink></div>;
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main><Footer /><MobileDock /></>;
}
