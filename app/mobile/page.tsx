import type { Metadata } from "next";
import { MobilePage } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"AUTNMOUS Mobile",description:"The upcoming mobile command center for signals, approvals, customers, and ALMA."};
export default function Page(){return <AutnmousShell><MobilePage/></AutnmousShell>}
