import { OnboardingForm } from "@/components/contact-forms";
import { PageShell } from "@/components/site-chrome";
import { OnboardingIntro } from "@/components/localized-page-content";
export default function Onboarding(){return <PageShell><section className="section-shell form-shell"><OnboardingIntro/><OnboardingForm/></section></PageShell>}
