import { AutnmousMarketing } from "@/components/autnmous-marketing";
import { AutnmousShell } from "@/components/autnmous/shell";
import { createPageMetadata } from "@/lib/app-url";

export const metadata = createPageMetadata({ title: "AUTNMOUS · The connected business ecosystem", description: "One connected ecosystem for acquiring customers, operating businesses, and coordinating intelligent systems—developed by SEAINT Intelligence and powered by ALMA.", path: "/" });

export default function Home() {
  return <AutnmousShell><AutnmousMarketing /></AutnmousShell>;
}
