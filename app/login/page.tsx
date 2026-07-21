import { PageShell } from "@/components/site-chrome";
import { LoginContent } from "@/components/localized-page-content";
import { isSupabaseConfigured } from "@/lib/env";
export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}){const params=await searchParams;return <PageShell><LoginContent configured={isSupabaseConfigured} error={params.error}/></PageShell>}
