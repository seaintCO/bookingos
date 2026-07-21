import { notFound } from "next/navigation";
import { PageShell } from "@/components/site-chrome";
import { ProductContent } from "@/components/localized-page-content";
import { marketingProducts } from "@/lib/site-data";
export function generateStaticParams(){return marketingProducts.map(item=>({slug:item.slug}))}
export default async function Product({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const product=marketingProducts.find(x=>x.slug===slug);if(!product)notFound();return <PageShell><ProductContent product={product}/></PageShell>}
