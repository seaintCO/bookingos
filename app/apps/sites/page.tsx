import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"SEAINT Booking · Customer growth system",description:"Turn visitors into leads, appointments, and honest reviews with websites, booking, smart intake, follow-up, and review growth.",path:"/apps/sites"});
export default function Page(){return <AutnmousShell className="autnmous-sites-product"><AutnmousAppPage id="sites"/></AutnmousShell>}
