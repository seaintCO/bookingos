import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"AUTNMOUS Office",description:"The connected command center for customers, tasks, approvals, schedules, and operations."};
export default function Page(){return <AutnmousShell><AutnmousAppPage id="office"/></AutnmousShell>}
