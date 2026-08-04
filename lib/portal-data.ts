import "server-only";
import { requireOrganization } from "@/lib/auth";
import type {
  BookingStatus,
  DashboardBooking,
  DashboardCustomer,
  DashboardData,
  DashboardInvoice,
  InvoiceStatus,
} from "@/lib/dashboard";

export async function getPortalDashboardData(): Promise<DashboardData> {
  const { supabase, organization } = await requireOrganization();
  const organizationId = organization.id;

  const [
    bookingsResult,
    leadsResult,
    invoicesResult,
    profileResult,
    siteResult,
    settingsResult,
    paymentResult,
    calendarResult,
  ] = await Promise.all([
    supabase
      .from("booking_requests")
      .select("id,customer_name,email,phone,project_address,project_description,preferred_at,status,created_at,services(name_en)")
      .eq("organization_id", organizationId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("customer_leads")
      .select("id,name,email,phone,status,created_at")
      .eq("organization_id", organizationId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("invoices")
      .select("id,invoice_number,customer_name,customer_email,status,subtotal_cents,tax_cents,total_cents,due_at,payment_url,public_token,created_at,invoice_items(id,description,quantity,unit_price_cents)")
      .eq("organization_id", organizationId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("business_profiles")
      .select("owner_name,email,phone,whatsapp,primary_color")
      .eq("organization_id", organizationId)
      .maybeSingle(),
    supabase
      .from("tenant_sites")
      .select("slug,custom_domain,status")
      .eq("organization_id", organizationId)
      .maybeSingle(),
    supabase
      .from("booking_settings")
      .select("timezone")
      .eq("organization_id", organizationId)
      .maybeSingle(),
    supabase
      .from("payment_settings")
      .select("provider_label,payment_url")
      .eq("organization_id", organizationId)
      .maybeSingle(),
    supabase
      .from("calendar_connections")
      .select("provider,status")
      .eq("organization_id", organizationId)
      .limit(1)
      .maybeSingle(),
  ]);

  const bookings: DashboardBooking[] = (bookingsResult.data ?? []).map((row) => {
    const service = Array.isArray(row.services) ? row.services[0] : row.services;
    return {
      id: row.id,
      customerName: row.customer_name,
      email: row.email,
      phone: row.phone,
      service: (service as { name_en?: string } | null)?.name_en ?? "Estimate request",
      address: row.project_address,
      description: row.project_description,
      preferredAt: row.preferred_at,
      status: normalizeBookingStatus(row.status),
      createdAt: row.created_at,
    };
  });

  const customerMap = new Map<string, DashboardCustomer>();
  for (const lead of leadsResult.data ?? []) {
    const key = (lead.email || lead.phone || lead.id).toLowerCase();
    customerMap.set(key, {
      id: lead.id,
      name: lead.name,
      email: lead.email ?? "",
      phone: lead.phone ?? "",
      status: titleCase(lead.status),
      lastActivity: lead.created_at,
      bookingCount: 0,
    });
  }
  for (const booking of bookings) {
    const key = (booking.email || booking.phone || booking.id).toLowerCase();
    const existing = customerMap.get(key);
    customerMap.set(key, {
      id: existing?.id ?? `booking-${booking.id}`,
      name: booking.customerName,
      email: booking.email,
      phone: booking.phone,
      status: titleCase(booking.status),
      lastActivity:
        !existing || new Date(booking.createdAt) > new Date(existing.lastActivity)
          ? booking.createdAt
          : existing.lastActivity,
      bookingCount: (existing?.bookingCount ?? 0) + 1,
    });
  }

  const invoices: DashboardInvoice[] = (invoicesResult.data ?? []).map((row) => ({
    id: row.id,
    number: row.invoice_number,
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    status: normalizeInvoiceStatus(row.status),
    subtotalCents: row.subtotal_cents,
    taxCents: row.tax_cents,
    totalCents: row.total_cents,
    dueAt: row.due_at,
    paymentUrl: row.payment_url,
    publicToken: row.public_token,
    createdAt: row.created_at,
    items: (row.invoice_items ?? []).map((item: { id: string; description: string; quantity: number | string; unit_price_cents: number }) => ({
      id: item.id,
      description: item.description,
      quantity: Number(item.quantity),
      unitPriceCents: item.unit_price_cents,
    })),
  }));

  return {
    organizationId,
    organizationName: organization.name,
    bookings,
    customers: [...customerMap.values()].sort(
      (a, b) => +new Date(b.lastActivity) - +new Date(a.lastActivity),
    ),
    invoices,
    settings: {
      businessName: organization.name,
      ownerName: profileResult.data?.owner_name ?? "",
      email: profileResult.data?.email ?? "",
      phone: profileResult.data?.phone ?? "",
      whatsapp: profileResult.data?.whatsapp ?? "",
      primaryColor: profileResult.data?.primary_color ?? "#39e59b",
      timezone: settingsResult.data?.timezone ?? "America/Chicago",
      websiteSlug: siteResult.data?.slug ?? null,
      customDomain: siteResult.data?.custom_domain ?? null,
      websiteStatus: siteResult.data?.status ?? "draft",
      paymentProvider: paymentResult.data?.provider_label ?? "",
      paymentUrl: paymentResult.data?.payment_url ?? "",
      calendarProvider: calendarResult.data?.provider ?? null,
      calendarStatus: calendarResult.data?.status ?? "not_connected",
    },
  };
}

function normalizeBookingStatus(value: string): BookingStatus {
  return ["requested", "qualified", "confirmed", "completed", "cancelled"].includes(value)
    ? (value as BookingStatus)
    : "requested";
}

function normalizeInvoiceStatus(value: string): InvoiceStatus {
  return ["draft", "sent", "viewed", "deposit_requested", "paid", "overdue", "cancelled"].includes(value)
    ? (value as InvoiceStatus)
    : "draft";
}

function titleCase(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}
