import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"AUTNMOUS Real Estate · Enterprise pilot",description:"Preview a connected inquiry-to-close operating system for agents and property teams.",path:"/industries/real-estate"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="real-estate"/></AutnmousShell>}
