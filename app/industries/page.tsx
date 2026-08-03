import { IndustriesIndex } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"AUTNMOUS industry systems",description:"Explore enterprise-pilot systems for construction and real estate workflows.",path:"/industries"});
export default function Page(){return <AutnmousShell><IndustriesIndex/></AutnmousShell>}
