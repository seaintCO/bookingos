import type { Metadata } from "next";
import { IndustriesIndex } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata:Metadata={title:"Industry systems",description:"Explore specialized AUTNMOUS systems for construction and real estate."};
export default function Page(){return <AutnmousShell><IndustriesIndex/></AutnmousShell>}
