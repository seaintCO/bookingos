export type DashboardView =
  | "overview"
  | "bookings"
  | "customers"
  | "calendar"
  | "invoices"
  | "website"
  | "integrations";

export type BookingStatus =
  | "requested"
  | "qualified"
  | "confirmed"
  | "completed"
  | "cancelled";

export type InvoiceStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "deposit_requested"
  | "paid"
  | "overdue"
  | "cancelled";

export type DashboardBooking = {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  service: string;
  address: string;
  description: string;
  preferredAt: string | null;
  status: BookingStatus;
  createdAt: string;
};

export type DashboardCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  lastActivity: string;
  bookingCount: number;
};

export type DashboardInvoiceItem = {
  id?: string;
  description: string;
  quantity: number;
  unitPriceCents: number;
};

export type DashboardInvoice = {
  id: string;
  number: string;
  customerName: string;
  customerEmail: string;
  status: InvoiceStatus;
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
  dueAt: string | null;
  paymentUrl: string | null;
  publicToken: string;
  createdAt: string;
  items: DashboardInvoiceItem[];
};

export type DashboardSettings = {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  whatsapp: string;
  primaryColor: string;
  timezone: string;
  websiteSlug: string | null;
  customDomain: string | null;
  websiteStatus: string;
  paymentProvider: string;
  paymentUrl: string;
  calendarProvider: string | null;
  calendarStatus: string;
};

export type DashboardData = {
  organizationId: string;
  organizationName: string;
  bookings: DashboardBooking[];
  customers: DashboardCustomer[];
  invoices: DashboardInvoice[];
  settings: DashboardSettings;
};

export const dashboardDemoData: DashboardData = {
  organizationId: "demo-organization",
  organizationName: "Rivera Construction",
  bookings: [
    {
      id: "booking-1",
      customerName: "Elena Martinez",
      email: "elena@example.com",
      phone: "(615) 555-0148",
      service: "Kitchen remodel",
      address: "Murfreesboro, TN",
      description: "Replace cabinets, countertops, flooring, and lighting.",
      preferredAt: "2026-07-28T14:30:00-05:00",
      status: "qualified",
      createdAt: "2026-07-27T08:15:00-05:00",
    },
    {
      id: "booking-2",
      customerName: "Marcus Hill",
      email: "marcus@example.com",
      phone: "(615) 555-0192",
      service: "Deck replacement",
      address: "Franklin, TN",
      description: "Remove the existing deck and quote a new composite deck.",
      preferredAt: "2026-07-29T10:00:00-05:00",
      status: "confirmed",
      createdAt: "2026-07-26T16:42:00-05:00",
    },
    {
      id: "booking-3",
      customerName: "Sofia Alvarez",
      email: "sofia@example.com",
      phone: "(615) 555-0116",
      service: "Bathroom remodel",
      address: "Nashville, TN",
      description: "Primary bathroom tile, shower, vanity, and fixtures.",
      preferredAt: "2026-07-30T09:00:00-05:00",
      status: "requested",
      createdAt: "2026-07-27T09:26:00-05:00",
    },
  ],
  customers: [
    { id: "customer-1", name: "Elena Martinez", email: "elena@example.com", phone: "(615) 555-0148", status: "Qualified", lastActivity: "2026-07-27T08:15:00-05:00", bookingCount: 1 },
    { id: "customer-2", name: "Marcus Hill", email: "marcus@example.com", phone: "(615) 555-0192", status: "Confirmed", lastActivity: "2026-07-26T16:42:00-05:00", bookingCount: 1 },
    { id: "customer-3", name: "Sofia Alvarez", email: "sofia@example.com", phone: "(615) 555-0116", status: "New", lastActivity: "2026-07-27T09:26:00-05:00", bookingCount: 1 },
  ],
  invoices: [
    {
      id: "invoice-1",
      number: "INV-2026-0042",
      customerName: "Marcus Hill",
      customerEmail: "marcus@example.com",
      status: "sent",
      subtotalCents: 680000,
      taxCents: 0,
      totalCents: 680000,
      dueAt: "2026-08-02",
      paymentUrl: "https://example.com/pay",
      publicToken: "demo-invoice",
      createdAt: "2026-07-26T17:10:00-05:00",
      items: [{ description: "Composite deck project deposit", quantity: 1, unitPriceCents: 680000 }],
    },
  ],
  settings: {
    businessName: "Rivera Construction",
    ownerName: "Luis Rivera",
    email: "office@riveraconstruction.com",
    phone: "(615) 555-0104",
    whatsapp: "(615) 555-0104",
    primaryColor: "#39e59b",
    timezone: "America/Chicago",
    websiteSlug: "rivera-construction",
    customDomain: "book.riveraconstruction.com",
    websiteStatus: "published",
    paymentProvider: "Square",
    paymentUrl: "https://example.com/pay",
    calendarProvider: "google",
    calendarStatus: "connected",
  },
};
