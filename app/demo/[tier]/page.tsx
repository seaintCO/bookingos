import { BookingDemo } from "@/components/booking-demo";
export function generateStaticParams(){return [{tier:"booking-page"},{tier:"business-system"}]}
export default async function DemoPage({params}:{params:Promise<{tier:string}>}){const {tier}=await params;return <BookingDemo business={tier==="business-system"}/>}
