import { AlmaPage } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"ALMA · Intelligence and orchestration",description:"Understand the intelligence engine developed by SEAINT Intelligence that coordinates context and approval-aware work across AUTNMOUS.",path:"/alma"});
export default function Page(){return <AutnmousShell><AlmaPage/></AutnmousShell>}
