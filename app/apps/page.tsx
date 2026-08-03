import { AppsIndex } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata = createPageMetadata({ title: "AUTNMOUS products", description: "Explore SEAINT Booking, Office, iALMA, NOCTURAI, VOYNUE, and connected industry systems with clear availability.", path: "/apps" });
export default function Page(){return <AutnmousShell><AppsIndex/></AutnmousShell>}
