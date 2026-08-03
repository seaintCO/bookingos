import { PageShell } from "@/components/site-chrome";
import { IalmaPage } from "@/components/ialma-experience";
import { createPageMetadata } from "@/lib/app-url";

export const metadata = createPageMetadata({ title: "iALMA experience", description: "Explore the bilingual, approval-aware intelligent workspace powered by ALMA.", path: "/ialma" });

export default function Page() {
  return <PageShell><IalmaPage /></PageShell>;
}
