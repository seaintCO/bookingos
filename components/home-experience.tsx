"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";
import { LaunchSandbox } from "@/components/launch-sandbox";
import { IalmaHomeSection } from "@/components/ialma-experience";
export function HomeExperience() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <div className="launch-home">
      <section className="launch-intro section-shell">
        <div>
          <span className="eyebrow">
            {es ? "BOOKING OS · SISTEMA PARA CONTRATISTAS" : "BOOKING OS · BUILT FOR CONTRACTORS"}
          </span>
          <h1>
            {es ? "No pierdas otro prospecto." : "Never miss a lead."}
          </h1>
          <p>
            {es
              ? "Booking OS captura, califica y agenda solicitudes de cotización, y después organiza el trabajo para todo tu equipo."
              : "Booking OS captures, qualifies, and books estimate requests—then organizes the work for your entire team."}
          </p>
          <div>
            <BookingLink
              ariaLabel={es ? "Agendar una consulta" : "Book a consultation"}
            >
              {es ? "Agendar una consulta" : "Book a consultation"}
            </BookingLink>
            <Link href="/packages">
              {es ? "Ver paquetes" : "View packages"}
              <ArrowRight />
            </Link>
          </div>
          <div className="launch-outcomes" aria-label={es ? "Resultados del sistema" : "System outcomes"}>
            {(es
              ? ["Captura", "Califica", "Agenda", "Asigna"]
              : ["Capture", "Qualify", "Book", "Assign"]
            ).map((item, index) => (
              <span key={item}>
                <i>0{index + 1}</i>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
      <div className="section-shell launch-sandbox-wrap">
        <LaunchSandbox />
      </div>
      <IalmaHomeSection />
      <aside className="launch-persistent-cta">
        <span>
          {es
            ? "¿Listo para configurar tu sistema?"
            : "Ready to configure your system?"}
        </span>
        <BookingLink
          showArrow={false}
          ariaLabel={es ? "Agendar una consulta" : "Book a consultation"}
        >
          {es ? "Agendar una consulta" : "Book a consultation"}
        </BookingLink>
      </aside>
    </div>
  );
}
