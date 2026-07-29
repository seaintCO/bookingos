import { BookingDashboardExperience } from "@/components/platform-operations";
import { requireOrganization } from "@/lib/auth";

export async function DashboardRoute({ module }: { module: string }) {
  const { organization } = await requireOrganization();
  return <BookingDashboardExperience organization={organization.name} module={module} />;
}
