import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"AUTNMOUS Office",description:"A private-access command center for customers, projects, tasks, approvals, calendars, and business operations.",path:"/apps/office"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="office"/></AutnmousShell>}
