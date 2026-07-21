import { notFound } from "next/navigation";
import { PageShell } from "@/components/site-chrome";
import { PackageContent } from "@/components/localized-page-content";
import { packages } from "@/lib/site-data";
export function generateStaticParams(){return Object.values(packages).map(item=>({slug:item.slug}))}
export default async function PackagePage({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const item=Object.values(packages).find(x=>x.slug===slug);if(!item)notFound();return <PageShell><PackageContent item={item}/></PageShell>}
