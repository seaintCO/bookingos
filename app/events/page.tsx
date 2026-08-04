import { EventsPage } from "@/components/autnmous/events-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";

export const metadata = createPageMetadata({
  title: "Workshops & Events",
  description: "Live AUTNMOUS workshops for agentic AI work and building your own AI assistant. August 2026 sessions are limited to 20 people each.",
  path: "/events",
});

export default function Page() {
  return <AutnmousShell><EventsPage /></AutnmousShell>;
}
