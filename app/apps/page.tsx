import type { Metadata } from "next";
import { AppsIndex } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
export const metadata: Metadata = { title: "Products", description: "Explore the modular AUTNMOUS business ecosystem." };
export default function Page(){return <AutnmousShell><AppsIndex/></AutnmousShell>}
