import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"AUTNMOUS Sites & Booking",description:"Finished bilingual websites and booking experiences built to turn visitors into customers."};
export default function Page(){return <AutnmousShell className="autnmous-sites-product"><AutnmousAppPage id="sites"/></AutnmousShell>}
