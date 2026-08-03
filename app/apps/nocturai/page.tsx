import { AutnmousAppPage } from "@/components/autnmous/app-page";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"NOCTURAI Creative Studio · Early access",description:"Generate images, videos, visual campaigns, product imagery, and branded content through an ALMA-powered creative workspace.",path:"/apps/nocturai"});
export default function Page(){return <AutnmousShell><AutnmousAppPage id="nocturai"/></AutnmousShell>}
