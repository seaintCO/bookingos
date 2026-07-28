import assert from "node:assert/strict";
import test from "node:test";
import React, { useState } from "react";
import { act, create, type ReactTestInstance } from "react-test-renderer";
import {
  LocaleProvider,
  LanguageToggle,
  useLocale,
} from "../components/locale-provider";
import { HeroSystem } from "../components/hero-system";
import { BookingDemo } from "../components/booking-demo";
import { Header } from "../components/site-chrome";
import { HomeExperience } from "../components/home-experience";
import { PremiumCTA } from "../components/ui/premium-cta";
import { siteConfig } from "../lib/site-config";
import { LaunchSandbox } from "../components/launch-sandbox";
import { PackagesPage } from "../components/packages-page";
import { IalmaPage } from "../components/ialma-experience";

const store = new Map<string, string>();
Object.assign(globalThis, {
  document: { cookie: "", documentElement: { lang: "en" } },
  localStorage: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  },
  window: { addEventListener: () => {}, removeEventListener: () => {} },
  self: globalThis,
  requestIdleCallback: (callback: () => void) => {
    callback();
    return 1;
  },
  cancelIdleCallback: () => {},
  IS_REACT_ACT_ENVIRONMENT: true,
});

function textOf(node: ReactTestInstance): string {
  return node.children
    .map((child) => (typeof child === "string" ? child : textOf(child)))
    .join("");
}
function button(root: ReactTestInstance, label: string) {
  const found = root
    .findAllByType("button")
    .find(
      (node) =>
        textOf(node).includes(label) || node.props["aria-label"] === label,
    );
  assert.ok(found, `button ${label} should exist`);
  return found;
}

function StatefulLocaleFixture() {
  const { locale } = useLocale();
  const [value, setValue] = useState("");
  return (
    <>
      <LanguageToggle />
      <input
        aria-label="preserved"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <p>{locale === "es" ? "Formulario preservado" : "Form preserved"}</p>
    </>
  );
}

test("English/Spanish switching persists and preserves mounted form state", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <StatefulLocaleFixture />
      </LocaleProvider>,
    );
  });
  const input = tree.root.findByProps({ "aria-label": "preserved" });
  await act(() =>
    input.props.onChange({ target: { value: "Kitchen project" } }),
  );
  await act(() => button(tree.root, "ES").props.onClick());
  assert.equal(input.props.value, "Kitchen project");
  assert.match(textOf(tree.root), /Formulario preservado/);
  assert.equal(store.get("booking_os_locale"), "es");
  assert.match(String(globalThis.document.cookie), /booking_os_locale=es/);
  tree.unmount();
});

test("hero progresses, preserves state across locale changes, confirms, and resets", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <LanguageToggle />
        <HeroSystem />
      </LocaleProvider>,
    );
  });
  await act(() => button(tree.root, "Bathroom").props.onClick());
  await act(() => button(tree.root, "Continue").props.onClick());
  const description = tree.root.findByType("textarea");
  await act(() =>
    description.props.onChange({
      target: { value: "Replace the shower and tile" },
    }),
  );
  await act(() => button(tree.root, "Simulate photo upload").props.onClick());
  await act(() =>
    tree.root.findByProps({ "aria-label": "Remove photo 1" }).props.onClick(),
  );
  assert.match(textOf(tree.root), /2 sample photos added/);
  await act(() => button(tree.root, "ES").props.onClick());
  assert.equal(
    tree.root.findByType("textarea").props.value,
    "Replace the shower and tile",
  );
  assert.match(textOf(tree.root), /2 fotos de muestra agregadas/);
  await act(() => button(tree.root, "Continuar").props.onClick());
  const date = tree.root.findByProps({ "aria-label": "Fecha de cotización" });
  const time = tree.root.findByProps({ "aria-label": "Horario de llegada" });
  await act(() => date.props.onChange({ target: { value: "2026-08-15" } }));
  await act(() => time.props.onChange({ target: { value: "4:00 PM" } }));
  await act(() => button(tree.root, "Confirmar cotización").props.onClick());
  assert.match(textOf(tree.root), /Confirmación enviada/);
  await act(() =>
    tree.root.findByProps({ "aria-label": "Reiniciar demo" }).props.onClick(),
  );
  assert.match(textOf(tree.root), /¿Qué proyecto tienes en mente?/);
  tree.unmount();
});

test("booking sandbox validation translates and progress survives locale switching", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <LanguageToggle />
        <BookingDemo />
      </LocaleProvider>,
    );
  });
  await act(() => button(tree.root, "Continue").props.onClick());
  await act(() => button(tree.root, "Continue").props.onClick());
  assert.match(textOf(tree.root), /Choose a service/);
  await act(() => button(tree.root, "Bathroom remodel").props.onClick());
  await act(() => button(tree.root, "ES").props.onClick());
  assert.ok(
    tree.root
      .findAllByType("button")
      .some(
        (node) =>
          textOf(node).includes("Baño") &&
          node.props.className.includes("selected"),
      ),
  );
  assert.match(textOf(tree.root), /Selecciona un servicio|Baño/);
  tree.unmount();
});

test("mobile header exposes locale controls without opening navigation and closes on navigation", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <Header />
      </LocaleProvider>,
    );
  });
  assert.equal(
    tree.root.findAllByProps({ className: "language-toggle header-language" }).length,
    1,
  );
  const menu = tree.root.findByProps({ "aria-label": "Toggle menu" });
  await act(() => menu.props.onClick());
  assert.equal(tree.root.findByType("nav").props.className, "nav-links open");
  assert.equal(
    tree.root.findAllByProps({ className: "language-toggle mobile-language" })
      .length,
    0,
  );
  assert.equal(textOf(tree.root.findByType("nav").findAllByType("a")[0]), "Home");
  const firstLink = tree.root.findByType("nav").findAllByType("a")[0];
  await act(() =>
    firstLink.props.onClick({
      defaultPrevented: true,
      currentTarget: { nodeName: "A" },
    }),
  );
  assert.equal(tree.root.findByType("nav").props.className, "nav-links");
  tree.unmount();
});

test("homepage is consultation-first with no checkout destination", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <HomeExperience />
      </LocaleProvider>,
    );
  });
  const hrefs = tree.root.findAllByType("a").map((node) => node.props.href);
  assert.ok(hrefs.includes("/packages"));
  assert.ok(hrefs.includes(siteConfig.bookingUrl));
  assert.equal(
    hrefs.some((href) => String(href).includes("checkout")),
    false,
  );
  assert.doesNotMatch(
    textOf(tree.root),
    /Buy now|Purchase|Start checkout|Subscribe|Launch for \$500/i,
  );
  tree.unmount();
});

test("full launch sandbox qualifies, books, creates work, runs a workflow, estimates, translates, and resets", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <LanguageToggle />
        <LaunchSandbox />
      </LocaleProvider>,
    );
  });
  let selects = tree.root.findAllByType("select");
  for (const [index, value] of [
    [1, "Bathroom remodel"],
    [2, "Nashville"],
    [3, "Within 30 days"],
    [4, "$2,500–$10,000"],
  ] as const)
    await act(() =>
      tree.root.findAllByType("select")[index].props.onChange({ target: { value } }),
    );
  await act(() =>
    tree.root
      .findByType("textarea")
      .props.onChange({ target: { value: "Replace tile and shower" } }),
  );
  await act(() => button(tree.root, "Simulate photo uploads").props.onClick());
  assert.match(textOf(tree.root), /Project qualified/);
  await act(() => button(tree.root, "Continue").props.onClick());
  const date = tree.root
    .findAllByType("input")
    .find((node) => node.props.type === "date");
  assert.ok(date);
  await act(() => date.props.onChange({ target: { value: "2026-08-10" } }));
  selects = tree.root.findAllByType("select");
  await act(() =>
    selects.at(-1)!.props.onChange({ target: { value: "2:30 PM" } }),
  );
  await act(() => button(tree.root, "Confirm appointment").props.onClick());
  assert.match(textOf(tree.root), /Fictional project created/);
  await act(() => button(tree.root, "Continue").props.onClick());
  assert.ok(
    tree.root
      .findAllByProps({ "aria-label": "Task title" })
      .some((node) => node.props.value === "Review lead"),
  );
  const taskTitle = tree.root
    .findAllByProps({ "aria-label": "Task title" })
    .find((node) => node.props.value === "");
  assert.ok(taskTitle);
  await act(() =>
    taskTitle.props.onChange({ target: { value: "Call supplier" } }),
  );
  await act(() => button(tree.root, "Add task").props.onClick());
  assert.ok(
    tree.root
      .findAllByProps({ "aria-label": "Task title" })
      .some((node) => node.props.value === "Call supplier"),
  );
  await act(() => button(tree.root, "ES").props.onClick());
  assert.match(textOf(tree.root), /Tareas|Por hacer/);
  assert.ok(
    tree.root
      .findAllByProps({ "aria-label": "Título de tarea" })
      .some((node) => node.props.value === "Call supplier"),
  );
  await act(() => button(tree.root, "Continuar").props.onClick());
  const message = tree.root.findByType("textarea");
  await act(() =>
    message.props.onChange({
      target: { value: "Necesito confirmar la visita" },
    }),
  );
  await act(() =>
    button(tree.root, "Ejecutar flujo").props.onClick(),
  );
  assert.match(
    textOf(tree.root),
    /No se envió email, llamada, mensaje ni actualización de calendario/,
  );
  await act(() => button(tree.root, "Continuar").props.onClick());
  assert.match(textOf(tree.root), /Valores ficticios de demostración/);
  await act(() => button(tree.root, "Continuar").props.onClick());
  assert.match(textOf(tree.root), /Recorrido completo/);
  await act(() => button(tree.root, "Reiniciar sandbox").props.onClick());
  assert.match(textOf(tree.root), /Requiere revisión del dueño/);
  tree.unmount();
});

test("all package sales actions use Calendly and Autonomous Office has custom pricing", async () => {
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <PackagesPage />
      </LocaleProvider>,
    );
  });
  const links = tree.root.findAllByType("a");
  const consultationLinks = links.filter((node) => node.props.href === siteConfig.bookingUrl);
  assert.equal(consultationLinks.length, 4);
  assert.ok(links.some((node) => node.props.href === "/ialma"));
  assert.match(textOf(tree.root), /Autonomous OfficeCustom pricing/);
  assert.match(textOf(tree.root), /Business System\$2,000 setup/);
  assert.match(textOf(tree.root), /Give every referral and social visitor/);
  await act(() =>
    tree.root.findAllByProps({ "aria-label": "Next benefit" })[0].props.onClick(),
  );
  assert.match(textOf(tree.root), /Collect the job details you normally have to chase down/);
  assert.doesNotMatch(
    textOf(tree.root),
    /Checkout|Buy now|Purchase|Subscribe/i,
  );
  tree.unmount();
});

test("iALMA explains the add-on, runs safely, and translates without leaving Booking OS", async () => {
  store.clear();
  let tree!: ReturnType<typeof create>;
  await act(() => {
    tree = create(
      <LocaleProvider initialLocale="en">
        <LanguageToggle />
        <IalmaPage />
      </LocaleProvider>,
    );
  });
  assert.match(textOf(tree.root), /intelligent office that works beside your team/i);
  assert.match(textOf(tree.root), /Custom systems/i);
  assert.ok(tree.root.findAllByType("img").some((node) => node.props.src === "/ialma-female.webp"));
  assert.ok(tree.root.findAllByType("img").some((node) => node.props.src === "/ialma-male.webp"));
  await act(() => button(tree.root, "Male representative").props.onClick());
  await act(() => button(tree.root, "Sales setter").props.onClick());
  assert.match(textOf(tree.root), /digital sales setter/i);
  await act(() => button(tree.root, "Run demonstration").props.onClick());
  assert.match(textOf(tree.root), /Workflow prepared/);
  assert.match(textOf(tree.root), /No calls, emails, messages, or calendar changes are sent/);
  await act(() => button(tree.root, "ES").props.onClick());
  assert.match(textOf(tree.root), /oficina inteligente que trabaja junto a tu equipo/i);
  assert.match(textOf(tree.root), /No se envían llamadas, emails, mensajes ni cambios de calendario/);
  assert.ok(tree.root.findAllByType("a").some((node) => node.props.href === siteConfig.bookingUrl));
  tree.unmount();
});

test("premium CTA supports external links, pointer glow, loading, and disabled buttons", async () => {
  let links!: ReturnType<typeof create>;
  await act(() => {
    links = create(
      <PremiumCTA booking ariaLabel="Book a call">
        Book a call
      </PremiumCTA>,
    );
  });
  const anchor = links.root.findByType("a");
  assert.equal(anchor.props.href, siteConfig.bookingUrl);
  assert.equal(anchor.props.target, "_blank");
  const values = new Map<string, string>();
  anchor.props.onPointerMove({
    pointerType: "mouse",
    clientX: 25,
    clientY: 15,
    currentTarget: {
      getBoundingClientRect: () => ({ left: 5, top: 5 }),
      style: {
        setProperty: (key: string, value: string) => values.set(key, value),
      },
    },
  });
  assert.equal(values.get("--x"), "20px");
  assert.equal(values.get("--y"), "10px");
  let action!: ReturnType<typeof create>;
  await act(() => {
    action = create(
      <PremiumCTA loading disabled>
        Submit
      </PremiumCTA>,
    );
  });
  assert.equal(action.root.findByType("button").props.disabled, true);
  links.unmount();
  action.unmount();
});
