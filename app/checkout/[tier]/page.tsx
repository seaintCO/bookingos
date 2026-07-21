import {redirect} from "next/navigation";import {siteConfig} from "@/lib/site-config";
export function generateStaticParams(){return [{tier:"booking-page"},{tier:"business-system"}]}
export default function Checkout(){redirect(siteConfig.bookingUrl)}
