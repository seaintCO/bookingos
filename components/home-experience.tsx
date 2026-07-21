"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";
import { LaunchSandbox } from "@/components/launch-sandbox";
export function HomeExperience() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <div className="launch-home">
      <section className="launch-intro section-shell">
        <div>
          <span className="eyebrow">BOOKING OS · LIVE SANDBOX</span>
          <h1>
            {es
              ? "Opera todo el recorrido del cliente."
              : "Run the customer journey."}
          </h1>
          <p>
            {es
              ? "Prueba cómo Booking OS captura un prospecto, califica el proyecto, agenda una cotización y crea el trabajo para tu equipo."
              : "Try how Booking OS captures a lead, qualifies the project, books an estimate, and creates the work for your team."}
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
        </div>
      </section>
      <div className="section-shell launch-sandbox-wrap">
        <LaunchSandbox />
      </div>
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
