import { CompanyPage } from "@/components/autnmous/content-pages";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";
export const metadata=createPageMetadata({title:"SEAINT Intelligence",description:"SEAINT Intelligence develops ALMA, which powers and coordinates the connected AUTNMOUS product ecosystem.",path:"/company"});
export default function Page(){return <AutnmousShell><CompanyPage/></AutnmousShell>}
