import { redirect } from "next/navigation";
import { AdminPlatformDashboard } from "@/components/platform-operations";
import { requireUser } from "@/lib/supabase/server";

export async function AdminRoute({ module, title }: { module: string; title: string }) {
  const auth = await requireUser();
  if (!auth) redirect("/login");
  const { data: profile } = await auth.supabase.from("profiles").select("role").eq("id", auth.user.id).single();
  if (!profile || !["staff", "administrator"].includes(profile.role)) redirect("/dashboard");
  return <AdminPlatformDashboard module={module} title={title} />;
}
