import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"NOCTURAI · Early access",description:"Explore after-hours lead intake, qualification, response preparation, and organized team handoffs.",path:"/apps/nocturai"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="nocturai"/></AutnmousShell>}
