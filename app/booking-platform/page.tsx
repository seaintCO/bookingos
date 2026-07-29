import Link from "next/link";
import { ArrowRight, CalendarCheck, ClipboardList, LayoutDashboard, Users } from "lucide-react";
import { PageShell } from "@/components/site-chrome";

export default function BookingPlatformPage() {
  return (
    <PageShell>
      <section className="product-overview section-shell">
        <span className="eyebrow">BOOKING PLATFORM</span>
        <h1>Turn availability into organized work.</h1>
        <p>A complete business website, live scheduling, customer records, intake questions, and an operational dashboard—prepared for your company.</p>
        <Link className="button" href="/start?plan=booking-platform">Start my platform <ArrowRight /></Link>
        <div className="product-module-grid">
          <article><CalendarCheck /><h2>Real availability</h2><p>Services, staff, durations, buffers, blocked dates, rescheduling, and cancellation rules.</p></article>
          <article><ClipboardList /><h2>Structured intake</h2><p>Collect the project details your team needs before confirming a visit.</p></article>
          <article><Users /><h2>Customer records</h2><p>Keep contact details, booking history, notes, and statuses in one organization-scoped record.</p></article>
          <article><LayoutDashboard /><h2>Operations dashboard</h2><p>Manage bookings and services without exposing a complicated website editor.</p></article>
        </div>
      </section>
    </PageShell>
  );
}
