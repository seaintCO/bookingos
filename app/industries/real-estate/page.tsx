import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"AUTNMOUS Real Estate",description:"A connected inquiry-to-close operating system for property teams."};
export default function Page(){return <AutnmousShell><AutnmousAppPage id="real-estate"/></AutnmousShell>}
