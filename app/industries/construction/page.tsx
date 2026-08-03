import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"AUTNMOUS Construction · Enterprise pilot",description:"Preview a lead-to-project operating system for estimates, takeoffs, tasks, approvals, and field coordination.",path:"/industries/construction"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="construction"/></AutnmousShell>}
