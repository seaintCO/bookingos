"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import {
  ArrowRight,
  Car,
  Check,
  CreditCard,
  FileText,
  Maximize2,
  Palette,
  Rotate3D,
  Shirt,
  Sticker,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { BookingLink } from "@/components/ui/premium-cta";

const products = [
  {
    id: "vehicle",
    image: "/marketplace/vehicle-graphics.svg",
    icon: Car,
    en: {
      name: "Vehicle graphics",
      short: "Full wraps, door graphics, and fleet-ready decals.",
      detail: "Designed around the exact panels and dimensions of your vehicle.",
    },
    es: {
      name: "Gráficos para vehículos",
      short: "Wraps completos, puertas y calcomanías para flotillas.",
      detail: "Diseñados según los paneles y medidas exactas de tu vehículo.",
    },
  },
  {
    id: "cards",
    image: "/marketplace/business-cards.svg",
    icon: CreditCard,
    en: {
      name: "Business cards",
      short: "Premium cards your team is proud to hand out.",
      detail: "Choose the finish, quantity, orientation, and information included.",
    },
    es: {
      name: "Tarjetas de presentación",
      short: "Tarjetas premium que tu equipo querrá entregar.",
      detail: "Elige acabado, cantidad, orientación e información incluida.",
    },
  },
  {
    id: "print",
    image: "/marketplace/flyers-brochures.svg",
    icon: FileText,
    en: {
      name: "Flyers & brochures",
      short: "Clear offers for neighborhoods, estimates, and events.",
      detail: "Single-page flyers, door hangers, mailers, and folded brochures.",
    },
    es: {
      name: "Flyers y folletos",
      short: "Ofertas claras para vecindarios, cotizaciones y eventos.",
      detail: "Flyers, colgadores de puerta, correo y folletos plegables.",
    },
  },
  {
    id: "field",
    image: "/marketplace/stickers-signs.svg",
    icon: Sticker,
    en: {
      name: "Stickers & field signs",
      short: "Make every tool, jobsite, and finished project visible.",
      detail: "Weather-resistant decals, equipment labels, and yard signs.",
    },
    es: {
      name: "Stickers y letreros",
      short: "Haz visible cada herramienta, proyecto y obra terminada.",
      detail: "Calcomanías resistentes, etiquetas y letreros para jardín.",
    },
  },
] as const;

const extras = {
  en: [
    ["Door hangers", "Target the streets around every finished project."],
    ["Uniform graphics", "Shirts, jackets, hats, and safety-wear layouts."],
    ["Estimate folders", "A polished leave-behind for higher-value bids."],
    ["Social media kit", "Matching covers, post templates, and ad graphics."],
  ],
  es: [
    ["Colgadores de puerta", "Promociona en las calles de cada proyecto terminado."],
    ["Gráficos para uniformes", "Diseños para camisas, chamarras, gorras y seguridad."],
    ["Carpetas de cotización", "Una presentación premium para proyectos de mayor valor."],
    ["Kit para redes sociales", "Portadas, plantillas y anuncios con la misma identidad."],
  ],
} as const;

export function MarketplaceStudio() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState(false);
  const [company, setCompany] = useState(es ? "Tu Empresa" : "Your Company");
  const [color, setColor] = useState("#2fbd82");
  const [fileName, setFileName] = useState("");
  const product = products[active];
  const copy = product[locale];

  const inspect = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 7, y: x * 9 });
  };

  const selectProduct = (index: number) => {
    setActive(index);
    setZoom(1);
    setRotation(0);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <main className="material-marketplace">
      <section className="material-hero section-shell">
        <span className="eyebrow">BOOKING OS · MARKETPLACE</span>
        <h1>{es ? "Pon tu marca en todas partes." : "Put your brand everywhere."}</h1>
        <p>
          {es
            ? "Visualiza tarjetas, vehículos, flyers, stickers y materiales de campo antes de producirlos. Cada pedido comienza con una consulta de diseño."
            : "Preview cards, vehicles, flyers, stickers, and field materials before production. Every order begins with a design consultation."}
        </p>
      </section>

      <section className="material-studio section-shell">
        <div className="material-tabs" role="tablist" aria-label={es ? "Materiales" : "Materials"}>
          {products.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active === index}
                className={active === index ? "active" : ""}
                onClick={() => selectProduct(index)}
              >
                <Icon />
                <span>{item[locale].name}</span>
                <small>0{index + 1}</small>
              </button>
            );
          })}
        </div>

        <div className="material-viewer">
          <div className="material-stage-shell">
            <header>
              <div>
                <i />
                {es ? "VISTA INTERACTIVA" : "INTERACTIVE PREVIEW"}
              </div>
              <span>{es ? "ARRASTRA · ACERCA · GIRA" : "DRAG · ZOOM · ROTATE"}</span>
            </header>
            <div
              className="material-stage"
              onPointerMove={inspect}
              onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            >
              <div
                className="material-object"
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y + rotation}deg) scale(${zoom})`,
                }}
              >
                <Image
                  key={product.image}
                  src={product.image}
                  alt={`${copy.name} — ${es ? "muestra con marca ficticia" : "sample fictional branding"}`}
                  fill
                  unoptimized
                  priority={active === 0}
                  sizes="(max-width: 800px) 100vw, 70vw"
                />
              </div>
              <div className="material-preview-chip">
                <span>{es ? "MUESTRA PARA" : "PREVIEW FOR"}</span>
                <b>{company || (es ? "Tu Empresa" : "Your Company")}</b>
                <i style={{ background: color }} />
              </div>
            </div>
            <footer className="material-controls">
              <button aria-label={es ? "Alejar" : "Zoom out"} onClick={() => setZoom((value) => Math.max(0.9, value - 0.1))}>
                <ZoomOut />
              </button>
              <input
                aria-label={es ? "Nivel de acercamiento" : "Zoom level"}
                type="range"
                min="0.9"
                max="1.5"
                step="0.05"
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
              />
              <button aria-label={es ? "Acercar" : "Zoom in"} onClick={() => setZoom((value) => Math.min(1.5, value + 0.1))}>
                <ZoomIn />
              </button>
              <Rotate3D />
              <input
                aria-label={es ? "Rotar vista" : "Rotate view"}
                type="range"
                min="-16"
                max="16"
                value={rotation}
                onChange={(event) => setRotation(Number(event.target.value))}
              />
              <button aria-label={es ? "Pantalla completa" : "Fullscreen preview"} onClick={() => setExpanded(true)}>
                <Maximize2 />
              </button>
            </footer>
          </div>

          <aside className="material-specs">
            <span className="demo-label">{es ? "CONFIGURA LA VISTA" : "CONFIGURE THE PREVIEW"}</span>
            <h2>{copy.name}</h2>
            <p>{copy.short}</p>
            <div className="material-detail"><Check /> {copy.detail}</div>
            <label>
              {es ? "Nombre de empresa" : "Company name"}
              <input value={company} onChange={(event) => setCompany(event.target.value)} maxLength={40} />
            </label>
            <label>
              {es ? "Color principal" : "Primary color"}
              <span className="material-color-input">
                <input type="color" value={color} onChange={(event) => setColor(event.target.value)} />
                <b>{color.toUpperCase()}</b>
              </span>
            </label>
            <label className="material-upload">
              <Upload />
              <span>
                <b>{fileName || (es ? "Seleccionar logo" : "Select your logo")}</b>
                <small>{es ? "Vista local; no se envía" : "Local preview; nothing is sent"}</small>
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/svg+xml,.pdf"
                onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
              />
            </label>
            <BookingLink ariaLabel={es ? `Consulta para ${copy.name}` : `${copy.name} consultation`}>
              {es ? "Diseñar conmigo" : "Design it with me"}
            </BookingLink>
            <small className="material-disclaimer">
              {es
                ? "Las imágenes muestran una dirección visual de ejemplo. Tu diseño final se prepara con tu logo, vehículo, medidas y aprobación."
                : "Images show a sample visual direction. Your final design is prepared using your logo, vehicle, measurements, and approval."}
            </small>
          </aside>
        </div>
      </section>

      <section className="material-grid-section section-shell">
        <div className="material-section-heading">
          <span className="eyebrow">{es ? "SISTEMA DE MARCA COMPLETO" : "COMPLETE BRAND SYSTEM"}</span>
          <h2>{es ? "Una identidad. Cada punto de contacto." : "One identity. Every customer touchpoint."}</h2>
        </div>
        <div className="material-offer-grid">
          {products.map((item, index) => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => { selectProduct(index); document.querySelector(".material-studio")?.scrollIntoView({ behavior: "smooth" }); }}>
                <Icon />
                <span>0{index + 1}</span>
                <h3>{item[locale].name}</h3>
                <p>{item[locale].short}</p>
                <b>{es ? "Ver muestra" : "View sample"} <ArrowRight /></b>
              </button>
            );
          })}
          {extras[locale].map(([name, description], index) => {
            const Icon = [Palette, Shirt, FileText, Sticker][index];
            return (
              <article key={name}>
                <Icon />
                <span>0{index + 5}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                <BookingLink showArrow={false} ariaLabel={`${es ? "Consultar" : "Consult about"} ${name}`}>
                  {es ? "Consultar" : "Discuss design"}
                </BookingLink>
              </article>
            );
          })}
        </div>
      </section>

      <section className="material-final">
        <div className="section-shell">
          <span className="eyebrow">{es ? "TU MARCA, EN EL MUNDO REAL" : "YOUR BRAND, IN THE REAL WORLD"}</span>
          <h2>{es ? "Lleva Booking OS más allá de la pantalla." : "Take Booking OS beyond the screen."}</h2>
          <BookingLink ariaLabel={es ? "Agendar consulta de diseño" : "Book a design consultation"}>
            {es ? "Agendar consulta de diseño" : "Book a design consultation"}
          </BookingLink>
        </div>
      </section>

      {expanded && (
        <div className="material-lightbox" role="dialog" aria-modal="true" aria-label={copy.name}>
          <button aria-label={es ? "Cerrar" : "Close"} onClick={() => setExpanded(false)}><X /></button>
          <div className="material-lightbox-image">
            <Image src={product.image} alt={copy.name} fill unoptimized sizes="100vw" />
          </div>
        </div>
      )}
    </main>
  );
}
