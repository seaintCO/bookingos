import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import React from "react";
import { act, create, type ReactTestInstance } from "react-test-renderer";
import { LocaleProvider } from "../components/locale-provider";
import { AutnmousAppPage } from "../components/autnmous/app-page";
import { MobilePage } from "../components/autnmous/content-pages";
import { SeaintBookingGrowthDemo, SeaintBookingPillars } from "../components/seaint-booking-growth-demo";
import { appActionLabel, appDestination, autnmousApps } from "../lib/autnmous-apps";
import { submitWebsiteIntake } from "../lib/intake-client";
import { validateIntakeInput } from "../lib/intake-validation";
import { generateReviewRequest, normalizeReviewUrl } from "../lib/review-request";
import { industryIntakeTemplates } from "../lib/smart-intake";
import { imageMimeFromSignature } from "../lib/intake-assets";

const root = process.cwd();
const textOf = (node: ReactTestInstance): string => node.children.map((child) => typeof child === "string" ? child : textOf(child)).join("");

Object.assign(globalThis, {
  document: { cookie: "", documentElement: { lang: "en" }, createElement: () => ({ click: () => {} }) },
  localStorage: { getItem: () => null, setItem: () => {} },
  window: { addEventListener: () => {}, removeEventListener: () => {}, setTimeout, clearTimeout, location: { assign: () => {} } },
  self: globalThis,
  requestIdleCallback: (callback: () => void) => { callback(); return 1; },
  cancelIdleCallback: () => {},
  IS_REACT_ACT_ENVIRONMENT: true,
});

test("product destinations use internal fallbacks and activate configured external URLs", () => {
  for (const product of autnmousApps) {
    if (!product.externalUrl) {
      assert.equal(appDestination(product), product.internalHref);
      assert.match(appActionLabel(product, "en"), /^Explore /);
    }
  }
  const configured = { ...autnmousApps[0], externalUrl: "https://office.example.com" };
  assert.equal(appDestination(configured), "https://office.example.com");
  assert.equal(appActionLabel(configured, "en"), `Visit ${configured.name}`);
  assert.equal(appActionLabel(configured, "es"), `Visitar ${configured.name}`);
});

test("smart intake is configuration-driven and supports varied question types", () => {
  assert.deepEqual(Object.keys(industryIntakeTemplates), ["salon", "construction", "realtor", "cleaning", "venue"]);
  for (const template of Object.values(industryIntakeTemplates)) {
    assert.ok(template.questions.length >= 5);
    assert.ok(template.questions.every((question) => question.id && question.label.en && question.label.es));
  }
  const types = new Set(Object.values(industryIntakeTemplates).flatMap((template) => template.questions.map((question) => question.type)));
  for (const type of ["select", "multiselect", "date", "time", "budget-range", "file-upload", "address", "checkbox", "textarea"]) assert.equal(types.has(type as never), true, type);
});

test("review request generator produces honest bilingual business messages", () => {
  const english = generateReviewRequest({ customerFirstName: "Maria", businessName: "Rivera Remodeling", serviceCompleted: "your kitchen project", staffMember: "Alex", tone: "warm", language: "en", reviewUrl: "https://g.page/r/example/review" });
  assert.match(english.sms, /honest feedback/);
  assert.match(english.sms, /Rivera Remodeling/);
  assert.equal(english.hasValidReviewUrl, true);
  assert.doesNotMatch(english.sms, /five-star|reward|discount/i);
  const spanish = generateReviewRequest({ customerFirstName: "María", businessName: "Rivera", serviceCompleted: "tu proyecto", tone: "professional", language: "es" });
  assert.match(spanish.sms, /reseña honesta/i);
  assert.equal(spanish.link, "[link]");
  assert.equal(normalizeReviewUrl("javascript:alert(1)"), "");
});

test("website builder returns specific bilingual validation errors", () => {
  const invalid = validateIntakeInput({ business: "", email: "wrong", phone: "12", services: [], logo: { name: "logo.svg", type: "image/svg+xml", size: 100 } }, "en");
  assert.ok(invalid.some((message) => message.includes("business name")));
  assert.ok(invalid.some((message) => message.includes("valid email")));
  assert.ok(invalid.some((message) => message.includes("at least one service")));
  assert.ok(invalid.some((message) => message.includes("PNG, JPG, or WEBP")));
  const valid = validateIntakeInput({ business: "Rivera Remodeling", email: "hello@rivera.com", phone: "6155550142", services: ["Remodeling"], logo: { name: "logo.png", type: "image/png", size: 5000 } }, "en");
  assert.deepEqual(valid, []);
});

test("intake upload validation checks image signatures rather than extensions", () => {
  assert.equal(imageMimeFromSignature(Uint8Array.from([0xff, 0xd8, 0xff, 0, 0, 0, 0, 0, 0, 0, 0, 0])), "image/jpeg");
  assert.equal(imageMimeFromSignature(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0])), "image/png");
  assert.equal(imageMimeFromSignature(new TextEncoder().encode("RIFF0000WEBP")), "image/webp");
  assert.equal(imageMimeFromSignature(new TextEncoder().encode("<svg onload")), null);
});

test("intake network failure is recoverable and retries reuse the same idempotency key", async () => {
  const keys: string[] = [];
  let attempts = 0;
  const fetcher: typeof fetch = async (_input, init) => {
    keys.push(new Headers(init?.headers).get("idempotency-key") ?? "");
    attempts += 1;
    if (attempts === 1) throw new Error("offline");
    return new Response(JSON.stringify({ id: "fbb4c80c-18eb-4fce-a591-cd148cb4745e" }), { status: 201, headers: { "content-type": "application/json" } });
  };
  const form = new FormData();
  form.set("payload", "{}");
  await assert.rejects(() => submitWebsiteIntake(form, "retry-key-123", { fetcher, timeoutMs: 100 }));
  const result = await submitWebsiteIntake(form, "retry-key-123", { fetcher, timeoutMs: 100 });
  assert.equal(result.id, "fbb4c80c-18eb-4fce-a591-cd148cb4745e");
  assert.deepEqual(keys, ["retry-key-123", "retry-key-123"]);
});

test("SEAINT Booking demo changes industries and advances the simulated customer record", async () => {
  let tree!: ReturnType<typeof create>;
  await act(() => { tree = create(<LocaleProvider initialLocale="en"><SeaintBookingGrowthDemo /></LocaleProvider>); });
  const salon = tree.root.findAllByType("button").find((node) => textOf(node).includes("Salon & barber"));
  assert.ok(salon);
  await act(() => salon.props.onClick());
  assert.match(textOf(tree.root), /Desired service/);
  const simulate = tree.root.findAllByType("button").find((node) => textOf(node).includes("Simulate new lead"));
  assert.ok(simulate);
  await act(() => simulate.props.onClick());
  assert.match(textOf(tree.root), /StatusLead/);
  tree.unmount();
});

test("SEAINT Booking names all six connected growth pillars", async () => {
  let tree!: ReturnType<typeof create>;
  await act(() => { tree = create(<LocaleProvider initialLocale="en"><SeaintBookingPillars /></LocaleProvider>); });
  const copy = textOf(tree.root);
  for (const pillar of ["Website", "Booking", "Lead capture", "Smart intake", "Review growth", "Customer follow-up"]) assert.match(copy, new RegExp(pillar));
  tree.unmount();
});

test("Office, iALMA, industry, and mobile preview controls expose visible states", async () => {
  let office!: ReturnType<typeof create>;
  await act(() => { office = create(<LocaleProvider initialLocale="en"><AutnmousAppPage id="office" /></LocaleProvider>); });
  const customers = office.root.findAllByType("button").find((node) => textOf(node) === "Customers");
  assert.ok(customers);
  await act(() => customers.props.onClick());
  assert.match(textOf(office.root), /Every customer keeps their context/);
  office.unmount();

  let ialma!: ReturnType<typeof create>;
  await act(() => { ialma = create(<LocaleProvider initialLocale="en"><AutnmousAppPage id="ialma" /></LocaleProvider>); });
  const prepare = ialma.root.findAllByType("button").find((node) => textOf(node).includes("Prepare actions"));
  assert.ok(prepare);
  await act(() => prepare.props.onClick());
  assert.match(textOf(ialma.root), /waiting for your approval/);
  ialma.unmount();

  let industry!: ReturnType<typeof create>;
  await act(() => { industry = create(<LocaleProvider initialLocale="en"><AutnmousAppPage id="construction" /></LocaleProvider>); });
  const priority = industry.root.findAllByType("button").find((node) => textOf(node).includes("View priority work"));
  assert.ok(priority);
  await act(() => priority.props.onClick());
  assert.match(textOf(industry.root), /Review kitchen margin/);
  industry.unmount();

  let mobile!: ReturnType<typeof create>;
  await act(() => { mobile = create(<LocaleProvider initialLocale="en"><MobilePage /></LocaleProvider>); });
  const voice = mobile.root.findAllByType("button").find((node) => textOf(node).includes("Open voice command"));
  assert.ok(voice);
  await act(() => voice.props.onClick());
  assert.match(textOf(mobile.root), /PRODUCT PREVIEW · NO MICROPHONE/);
  mobile.unmount();
});

test("NOCTURAI is an interactive image and video creative studio", async () => {
  let tree!: ReturnType<typeof create>;
  await act(() => { tree = create(<LocaleProvider initialLocale="en"><AutnmousAppPage id="nocturai" /></LocaleProvider>); });
  assert.match(textOf(tree.root), /CREATIVE GENERATION STUDIO/);
  assert.doesNotMatch(textOf(tree.root), /after hours|kitchen remodel|lead response/i);
  const video = tree.root.findAllByType("button").find((node) => textOf(node) === "Video");
  assert.ok(video);
  await act(() => video.props.onClick());
  assert.match(tree.root.findByType("textarea").props.value, /15-second cinematic product film/);
  const advanced = tree.root.findAllByType("button").find((node) => textOf(node).includes("Advanced"));
  assert.ok(advanced);
  await act(() => advanced.props.onClick());
  const max = tree.root.findAllByType("button").find((node) => textOf(node) === "MAX");
  assert.ok(max);
  await act(() => max.props.onClick());
  const generate = tree.root.findAllByType("button").find((node) => textOf(node).includes("Simulate generation"));
  assert.ok(generate);
  await act(() => generate.props.onClick());
  assert.match(textOf(tree.root), /Creative set ready for review/);
  assert.match(textOf(tree.root), /Video · MAX/);
  tree.unmount();
});

test("SEO, legal, and intake reliability configuration stays centralized", () => {
  const layout = fs.readFileSync(path.join(root, "app/layout.tsx"), "utf8");
  const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
  const robots = fs.readFileSync(path.join(root, "app/robots.ts"), "utf8");
  const intake = fs.readFileSync(path.join(root, "app/api/platform/intakes/route.ts"), "utf8");
  const migration = fs.readFileSync(path.join(root, "supabase/migrations/202608020001_intake_reliability.sql"), "utf8");
  for (const source of [layout, sitemap, robots]) assert.match(source, /getAppUrl/);
  assert.doesNotMatch(`${sitemap}\n${robots}`, /bookingos\.seaintelligence\.com/);
  assert.match(intake, /imageMimeFromSignature/);
  assert.match(intake, /idempotency_key/);
  assert.match(intake, /status: "failed"/);
  assert.match(migration, /image\/jpeg','image\/png','image\/webp/);
});
