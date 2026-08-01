import type { Metadata } from "next";
import { CompanyPage } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"Company",description:"SEAINT Intelligence develops AUTNMOUS and the ALMA intelligence architecture."};
export default function Page(){return <AutnmousShell><CompanyPage/></AutnmousShell>}
