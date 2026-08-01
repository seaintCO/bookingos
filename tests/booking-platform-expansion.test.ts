import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  canTransitionBooking,
  correctionAllowance,
  generateAvailability,
  resolveTenantHost,
  sanitizeSubdomain,
  templateCatalog,
  validateHostname,
} from "../lib/platform";
import { recommendPackage } from "../lib/package-recommender";

process.env.TZ = "America/Chicago";

const root = process.cwd();

test("template engine exposes five distinct categories and fifteen variations", () => {
  assert.equal(templateCatalog.length, 15);
  assert.deepEqual([...new Set(templateCatalog.map((item) => item.category))].sort(), ["beauty", "contractor", "portfolio", "professional", "restaurant"]);
  for (const category of ["beauty", "contractor", "portfolio", "professional", "restaurant"]) {
    assert.equal(templateCatalog.filter((item) => item.category === category).length, 3);
  }
  assert.equal(new Set(templateCatalog.map((item) => item.slug)).size, 15);
  assert.equal(new Set(templateCatalog.map((item) => item.heroImage)).size, 5);
  for (const template of templateCatalog) {
    assert.match(template.heroImage, /^\/templates\/.+-hero\.svg$/);
    assert.ok(template.headline.en.length > 10);
    assert.ok(template.headline.es.length > 10);
    assert.equal(fs.existsSync(path.join(root, "public", template.heroImage)), true, template.heroImage);
  }
});

test("tenant hostname resolution separates platform, subdomain, and custom domain", () => {
  assert.equal(resolveTenantHost("seaintbooking.com").kind, "platform");
  assert.deepEqual(resolveTenantHost("acme.seaintbooking.com"), { kind: "subdomain", hostname: "acme.seaintbooking.com", slug: "acme" });
  assert.equal(resolveTenantHost("www.acmecontracting.com").kind, "custom-domain");
  assert.equal(resolveTenantHost("bookingos-tau.vercel.app").kind, "platform");
  assert.equal(validateHostname("https://www.acmecontracting.com/path"), true);
  assert.equal(validateHostname("localhost"), false);
  assert.equal(sanitizeSubdomain("  ÁCME Roofing & Sons  "), "acme-roofing-sons");
});

test("support allowances and booking transitions enforce plan boundaries", () => {
  assert.deepEqual(correctionAllowance("ready-website", 0), { included: 1, used: 0, remaining: 1, paymentRequired: false });
  assert.equal(correctionAllowance("ready-website", 1).paymentRequired, true);
  assert.equal(correctionAllowance("booking-platform", 1).remaining, 1);
  assert.equal(canTransitionBooking("pending", "confirmed"), true);
  assert.equal(canTransitionBooking("completed", "confirmed"), false);
});

test("availability generation removes overlapping time without losing adjacent slots", () => {
  const slots = generateAvailability({
    date: new Date("2026-07-27T12:00:00.000Z"),
    rules: [{ day: 1, startMinutes: 9 * 60, endMinutes: 12 * 60 }],
    durationMinutes: 60,
    existing: [{ startsAt: "2026-07-27T15:00:00.000Z", endsAt: "2026-07-27T16:00:00.000Z" }],
  });
  assert.deepEqual(slots, ["2026-07-27T14:00:00.000Z", "2026-07-27T16:00:00.000Z"]);
});

test("production expansion migration includes tenancy, domains, tickets, booking, RLS, and concurrency protection", () => {
  const sql = fs.readFileSync(path.join(root, "supabase/migrations/202607290001_booking_platform_expansion.sql"), "utf8");
  for (const table of ["customer_intakes", "site_versions", "site_sections", "domains", "support_tickets", "booking_staff", "booking_availability_rules", "booking_customers", "bookings", "payments", "enterprise_leads", "app_settings"]) {
    assert.match(sql, new RegExp(`create table if not exists public\\.${table}`));
  }
  assert.match(sql, /enable row level security/);
  assert.match(sql, /bookings_staff_time_no_overlap/);
  assert.match(sql, /create_booking_atomically/);
  assert.match(sql, /contractor-bold/);
  assert.match(sql, /portfolio-simple/);
  assert.match(sql, /intake-assets/);
  assert.match(sql, /customerHeroUpload/);
});

test("platform routes, protected operations, APIs, and policy pages exist", () => {
  const routes = [
    "pricing/page.tsx", "templates/page.tsx", "templates/[category]/page.tsx", "templates/[category]/[variation]/page.tsx",
    "website/page.tsx", "booking-platform/page.tsx", "start/page.tsx", "request-change/page.tsx", "domain-connect/page.tsx",
    "dashboard/page.tsx", "dashboard/bookings/page.tsx", "dashboard/customers/page.tsx", "dashboard/services/page.tsx",
    "admin/orders/page.tsx", "admin/sites/page.tsx", "admin/domains/page.tsx", "admin/tickets/page.tsx",
    "api/platform/intakes/route.ts", "api/platform/availability/route.ts", "api/platform/bookings/route.ts", "api/platform/site-code/route.ts",
    "api/support-tickets/route.ts", "api/domains/route.ts", "api/site-inquiries/route.ts", "privacy/page.tsx", "terms/page.tsx",
    "maintenance-policy/page.tsx", "domain-policy/page.tsx", "site/[hostname]/[[...path]]/page.tsx",
  ];
  for (const route of routes) assert.equal(fs.existsSync(path.join(root, "app", route)), true, route);
  const proxy = fs.readFileSync(path.join(root, "proxy.ts"), "utf8");
  assert.match(proxy, /resolveTenantHost/);
  assert.match(proxy, /pathname\.startsWith\("\/dashboard"\)/);
});

test("customer generator accepts real assets and exports autonomous website code", () => {
  const start = fs.readFileSync(path.join(root, "components/platform-marketing.tsx"), "utf8");
  const intake = fs.readFileSync(path.join(root, "app/api/platform/intakes/route.ts"), "utf8");
  const generator = fs.readFileSync(path.join(root, "lib/site-generator.ts"), "utf8");
  assert.match(start, /Use SEAINT photo/);
  assert.match(start, /Upload my photo/);
  assert.match(start, /Download generated code/);
  assert.match(start, /Get my \$99 website/);
  assert.match(intake, /multipart\/form-data/);
  assert.match(intake, /intake-assets/);
  assert.match(generator, /generateStandaloneSite/);
  assert.match(generator, /class="hero"/);
  assert.match(generator, /@media\(max-width:760px\)/);
});

test("package finder recommends the smallest capable current offer", () => {
  assert.equal(recommendPackage({
    industry: "contractor",
    budget: "starter",
    need: "website",
    team: "solo",
  }).plan, "ready-website");
  assert.equal(recommendPackage({
    industry: "beauty",
    budget: "launch",
    need: "booking",
    team: "small",
  }).plan, "booking-platform");
  assert.equal(recommendPackage({
    industry: "restaurant",
    budget: "custom",
    need: "custom",
    team: "multi",
  }).plan, "enterprise");
  assert.equal(recommendPackage({
    industry: "professional",
    budget: "starter",
    need: "operations",
    team: "small",
  }).confidence, "guided");
});

test("homepage uses positive SEAINT positioning and routes visitors to the package finder", () => {
  const marketing = fs.readFileSync(path.join(root, "components/platform-marketing.tsx"), "utf8");
  const finder = fs.readFileSync(path.join(root, "components/package-finder.tsx"), "utf8");
  assert.doesNotMatch(marketing, /Wix|Squarespace|GoDaddy/i);
  assert.match(marketing, /pricing#package-finder/);
  assert.match(marketing, /Find my package/);
  assert.match(finder, /budget/);
  assert.match(finder, /industry/);
  assert.match(finder, /need/);
  assert.match(finder, /team/);
  assert.match(finder, /Compare all packages/);
});

test("every Ready Website includes four sections and direct contact actions", () => {
  const marketing = fs.readFileSync(path.join(root, "components/platform-marketing.tsx"), "utf8");
  const renderer = fs.readFileSync(path.join(root, "components/template-renderer.tsx"), "utf8");
  const contactForm = fs.readFileSync(path.join(root, "components/tenant-contact-form.tsx"), "utf8");
  const generator = fs.readFileSync(path.join(root, "lib/site-generator.ts"), "utf8");
  const inquiryApi = fs.readFileSync(path.join(root, "app/api/site-inquiries/route.ts"), "utf8");

  assert.match(marketing, /finished four-section website/);
  assert.match(marketing, /Home · Services · Work · Contact/);
  for (const section of ["home", "services", "work", "contact"]) {
    assert.match(generator, new RegExp(`id="${section}"`));
    assert.match(renderer, new RegExp(`id="${section}"`));
  }
  for (const protocol of ["tel:", "sms:", "mailto:"]) {
    assert.match(generator, new RegExp(protocol));
    assert.match(renderer, new RegExp(protocol));
  }
  assert.match(generator, /id="booking-form"/);
  assert.match(contactForm, /id="inquiry-form"/);
  assert.match(contactForm, /contactPreference/);
  assert.match(inquiryApi, /contact_preference/);
});
