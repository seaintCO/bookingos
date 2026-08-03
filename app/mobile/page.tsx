import { MobilePage } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata = createPageMetadata({ title: "AUTNMOUS Mobile", description: "The upcoming mobile command center for signals, approvals, customers, and ALMA.", path: "/mobile" });
export default function Page(){return <AutnmousShell><MobilePage/></AutnmousShell>}
