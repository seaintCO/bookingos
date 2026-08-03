import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"iALMA · Intelligent workspace",description:"Explore a private-preview workspace for analysis, preparation, bilingual support, and approval-aware actions powered by ALMA.",path:"/apps/ialma"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="ialma"/></AutnmousShell>}
