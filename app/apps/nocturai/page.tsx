import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"NOCTURAI",description:"After-hours lead response, qualification, and organized handoffs."};
export default function Page(){return <AutnmousShell><AutnmousAppPage id="nocturai"/></AutnmousShell>}
