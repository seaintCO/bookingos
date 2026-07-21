import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase/server";

export async function requireOrganization() {
  const auth = await requireUser();
  if (!auth) redirect("/login");
  const { data: membership } = await auth.supabase
    .from("organization_members")
    .select("id, role, organization_id, organizations(id, name)")
    .eq("user_id", auth.user.id)
    .limit(1)
    .maybeSingle();
  if (!membership?.organization_id) redirect("/onboarding");
  const related = membership.organizations as unknown as { id?: string; name?: string } | null;
  return {
    ...auth,
    membership,
    organization: { id: membership.organization_id, name: related?.name ?? "Your Company" },
  };
}
