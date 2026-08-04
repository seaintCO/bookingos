import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import React from "react";
import { act, create, type ReactTestInstance } from "react-test-renderer";
import { AutnmousMarketing } from "../components/autnmous-marketing";
import { EventsPage } from "../components/autnmous/events-page";
import { LocaleProvider } from "../components/locale-provider";
import { appDestination, autnmousApps, autnmousStatusCopy } from "../lib/autnmous-apps";
import { autnmousEvents } from "../lib/autnmous-events";

const root = process.cwd();
const textOf = (node: ReactTestInstance): string => node.children.map((child) => typeof child === "string" ? child : textOf(child)).join("");

Object.assign(globalThis, {
  document: { cookie: "", documentElement: { lang: "en" } },
  localStorage: { getItem: () => null, setItem: () => {} },
  window: { addEventListener: () => {}, removeEventListener: () => {} },
  self: globalThis,
  requestIdleCallback: (callback: () => void) => { callback(); return 1; },
  cancelIdleCallback: () => {},
  IS_REACT_ACT_ENVIRONMENT: true,
});

test("AUTNMOUS registry publishes the truthful product hierarchy and access states", () => {
  assert.deepEqual(autnmousApps.map((app) => app.id), ["office", "sites", "ialma", "nocturai", "voynue", "construction", "real-estate"]);
  assert.equal(autnmousApps.find((app) => app.id === "office")?.availability, "private-access");
  assert.equal(autnmousApps.find((app) => app.id === "sites")?.availability, "available");
  assert.equal(autnmousApps.find((app) => app.id === "ialma")?.availability, "private-preview");
  assert.equal(autnmousApps.find((app) => app.id === "nocturai")?.availability, "early-access");
  const nocturai = autnmousApps.find((app) => app.id === "nocturai")!;
  assert.equal(nocturai.eyebrow.en, "CREATIVE GENERATION STUDIO");
  assert.match(nocturai.summary.en, /images, videos, visual campaigns/i);
  assert.doesNotMatch(`${nocturai.headline.en} ${nocturai.summary.en} ${nocturai.description.en}`, /after hours|lead response|qualification/i);
  assert.equal(autnmousApps.find((app) => app.id === "voynue")?.availability, "coming-soon");
  assert.equal(autnmousApps.find((app) => app.id === "construction")?.availability, "enterprise-pilot");
  assert.equal(autnmousStatusCopy.available.es, "Disponible ahora");
  for (const app of autnmousApps) {
    assert.ok(app.headline.en.length > 20);
    assert.ok(app.headline.es.length > 20);
    assert.ok(app.capabilities.en.length >= 5);
    assert.ok(app.capabilities.es.length >= 5);
    assert.notEqual(app.internalHref, "#");
    assert.notEqual(appDestination(app), "#");
    if (!app.externalUrl) assert.equal(appDestination(app), app.internalHref);
  }
});

test("all requested ecosystem routes and existing Sites funnel remain present", () => {
  const routes = [
    "page.tsx", "apps/page.tsx", "apps/office/page.tsx", "apps/sites/page.tsx", "apps/ialma/page.tsx", "apps/nocturai/page.tsx", "apps/voynue/page.tsx",
    "industries/page.tsx", "industries/construction/page.tsx", "industries/real-estate/page.tsx", "alma/page.tsx", "company/page.tsx", "mobile/page.tsx",
    "events/page.tsx", "pricing/page.tsx", "templates/page.tsx", "start/page.tsx", "dashboard/page.tsx", "portal/page.tsx", "ialma/page.tsx",
  ];
  for (const route of routes) assert.equal(fs.existsSync(path.join(root, "app", route)), true, route);
  const sites = fs.readFileSync(path.join(root, "components/autnmous/app-page.tsx"), "utf8");
  assert.match(sites, /PlatformHome/);
  const platform = fs.readFileSync(path.join(root, "components/platform-marketing.tsx"), "utf8");
  assert.match(platform, /Get my \$99 website/);
  assert.match(platform, /Explore designs/);
  assert.match(platform, /PackageFinder/);
});

test("marketing identity, responsive layer, sitemap, and product URL configuration are centralized", () => {
  const home = fs.readFileSync(path.join(root, "components/autnmous-marketing.tsx"), "utf8");
  const shell = fs.readFileSync(path.join(root, "components/autnmous/shell.tsx"), "utf8");
  const productUi = fs.readFileSync(path.join(root, "components/autnmous/product-ui.tsx"), "utf8");
  const ialmaTeam = fs.readFileSync(path.join(root, "components/autnmous/ialma-team.tsx"), "utf8");
  const css = fs.readFileSync(path.join(root, "app/globals.css"), "utf8");
  const env = fs.readFileSync(path.join(root, ".env.example"), "utf8");
  const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
  assert.match(home, /One ecosystem/);
  assert.match(home, /Every system with a clear job/);
  assert.match(home, /UPCOMING WORKSHOPS/);
  assert.match(home, /LED BY OUR DEVELOPERS AND FOUNDERS/);
  assert.match(home, /View workshops and events/);
  assert.match(productUi, /THE AUTONOMOUS BUSINESS ECOSYSTEM/);
  assert.match(shell, /SEAINT Intelligence/);
  assert.match(shell, /Orchestrated by ALMA/);
  assert.match(css, /@media\(max-width:800px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /AUTNMOUS white SaaS visual system/);
  assert.match(css, /--an-bg:#fbfbfd/);
  assert.match(ialmaTeam, /ialma-female\.webp/);
  assert.match(ialmaTeam, /ialma-male\.webp/);
  assert.match(ialmaTeam, /AI interfaces, not human employees/);
  for (const key of ["OFFICE", "STUDIO", "SITES", "ALMA", "IALMA", "NOCTURAI", "VOYNUE", "CONSTRUCTION", "REAL_ESTATE"]) assert.match(env, new RegExp(`NEXT_PUBLIC_AUTNMOUS_${key}_URL=`));
  for (const route of ["/apps/office", "/apps/sites", "/apps/ialma", "/apps/nocturai", "/apps/voynue", "/industries/construction", "/industries/real-estate", "/alma", "/company", "/events", "/mobile"]) assert.match(sitemap, new RegExp(route.replaceAll("/", "\\/")));
  assert.match(shell, /Events/);
  assert.match(shell, /Talleres y eventos/);
});

test("August workshops publish truthful dates, pricing, capacity, and registration fallbacks", () => {
  assert.equal(autnmousEvents.length, 2);
  assert.deepEqual(autnmousEvents.map((event) => event.dateISO), ["2026-08-15", "2026-08-22"]);
  assert.deepEqual(autnmousEvents.map((event) => event.price), [0, 500]);
  assert.deepEqual(autnmousEvents.map((event) => event.capacity), [20, 20]);
  assert.match(autnmousEvents[0].format.en, /Zoom/);
  assert.match(autnmousEvents[0].title.en, /Agentic Work/);
  assert.match(autnmousEvents[1].title.en, /Build Your Own AI Assistant/);
  assert.match(autnmousEvents[1].description.en, /ChatGPT/);
  for (const event of autnmousEvents) {
    assert.notEqual(event.registrationUrl, "#");
    assert.equal(event.takeaways.en.length, 4);
    assert.equal(event.takeaways.es.length, 4);
  }
});

test("event finder switches from the free Zoom to the paid AI assistant workshop", async () => {
  let tree!: ReturnType<typeof create>;
  await act(() => { tree = create(<LocaleProvider initialLocale="en"><EventsPage /></LocaleProvider>); });
  assert.match(textOf(tree.root), /YOUR BEST FITAgentic Work/);
  const buildButton = tree.root.findAllByType("button").find((node) => textOf(node).includes("Build my assistant"));
  assert.ok(buildButton);
  await act(() => buildButton.props.onClick());
  assert.match(textOf(tree.root), /YOUR BEST FITBuild Your Own AI Assistant/);
  assert.match(textOf(tree.root), /\$500/);
  assert.match(textOf(tree.root), /20 people maximum/);
  tree.unmount();
});

test("homepage command center and iALMA explanation remain interactive and bilingual", async () => {
  let tree!: ReturnType<typeof create>;
  await act(() => { tree = create(<LocaleProvider initialLocale="en"><AutnmousMarketing/></LocaleProvider>); });
  assert.match(textOf(tree.root), /AUTNMOUS COMMAND CENTER/);
  assert.match(textOf(tree.root), /Operating normally/);
  const siteButton = tree.root.findAllByType("button").find((node) => textOf(node).includes("SEAINT Booking"));
  assert.ok(siteButton);
  await act(() => siteButton.props.onClick());
  assert.match(textOf(tree.root), /SEAINT Booking/);
  const workflowButton = tree.root.findAllByType("button").find((node) => textOf(node).includes("Run next signal"));
  assert.ok(workflowButton);
  await act(() => workflowButton.props.onClick());
  assert.match(textOf(tree.root), /Site visit confirmed/);
  const specialist = tree.root.findAllByType("button").find((node) => textOf(node).includes("Alex"));
  assert.ok(specialist);
  await act(() => specialist.props.onClick());
  assert.match(textOf(tree.root), /Organizes priority work/);
  assert.match(textOf(tree.root), /AI interfaces, not human employees/);
  tree.unmount();
});
