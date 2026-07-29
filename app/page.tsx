import { PageShell } from "@/components/site-chrome";
import { PlatformHome } from "@/components/platform-marketing";
import { IalmaHomeSection } from "@/components/ialma-experience";

export default function Home() {
  return <PageShell><PlatformHome /><IalmaHomeSection /></PageShell>;
}
