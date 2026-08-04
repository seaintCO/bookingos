import { BookingOSDashboard } from "@/components/booking-os-dashboard";
import { dashboardDemoData } from "@/lib/dashboard";

export default function DashboardDemoPage() {
  return <BookingOSDashboard initialData={dashboardDemoData} demo />;
}
