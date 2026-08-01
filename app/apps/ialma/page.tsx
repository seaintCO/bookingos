import type { Metadata } from "next";
import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"iALMA",description:"An intelligent workspace for analysis, preparation, and approval-aware actions."};
export default function Page(){return <AutnmousShell><AutnmousAppPage id="ialma"/></AutnmousShell>}
