import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"VOYNUE",description:"Connected inquiry, tour, proposal, event, and team operations for venues."};
export default function Page(){return <AutnmousShell><AutnmousAppPage id="voynue"/></AutnmousShell>}
