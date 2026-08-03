import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"VOYNUE · Coming soon",description:"Preview connected inquiry, tour, proposal, event, timeline, and team operations for venues.",path:"/apps/voynue"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="voynue"/></AutnmousShell>}
