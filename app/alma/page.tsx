import type { Metadata } from "next";
import { AlmaPage } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"ALMA",description:"The intelligence and orchestration architecture behind AUTNMOUS."};
export default function Page(){return <AutnmousShell><AlmaPage/></AutnmousShell>}
