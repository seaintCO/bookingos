import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"AUTNMOUS Construction",description:"A lead-to-project operating system for construction companies."};
export default function Page(){return <AutnmousShell><AutnmousAppPage id="construction"/></AutnmousShell>}
