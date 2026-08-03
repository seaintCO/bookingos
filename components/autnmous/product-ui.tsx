"use client";

import {
  Bot,
  Building2,
  CalendarRange,
  Command,
  Hammer,
  LayoutDashboard,
  Sparkles,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useLocale } from "@/components/locale-provider";
import { autnmousStatusCopy, type AutnmousApp, type AutnmousAppId, type AutnmousStatus } from "@/lib/autnmous-apps";

const iconMap: Record<AutnmousAppId, LucideIcon> = {
  office: LayoutDashboard,
  sites: CalendarRange,
  ialma: Sparkles,
  nocturai: WandSparkles,
  voynue: Building2,
  construction: Hammer,
  "real-estate": Building2,
};

export function AutnmousBrand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`autnmous-brand ${compact ? "is-compact" : ""}`}>
      <span className="autnmous-brand-word">AUTNMOUS</span>
      {!compact && <span className="autnmous-brand-tag">THE AUTONOMOUS BUSINESS ECOSYSTEM</span>}
    </span>
  );
}

export function ProductIcon({ id, size = 20 }: { id: AutnmousAppId; size?: number }) {
  const Icon = iconMap[id];
  return <Icon size={size} strokeWidth={1.7} />;
}

export function ProductStatus({ status }: { status: AutnmousStatus }) {
  const { locale } = useLocale();
  return <span className={`autnmous-status status-${status}`}><i />{autnmousStatusCopy[status][locale]}</span>;
}

export function ProductTile({ app, children }: { app: AutnmousApp; children?: ReactNode }) {
  const { locale } = useLocale();
  return (
    <article className={`autnmous-product-tile product-${app.id}`} style={{ "--product-accent": app.accent } as CSSProperties}>
      <div className="autnmous-product-icon"><ProductIcon id={app.id} /></div>
      <ProductStatus status={app.availability} />
      <span className="autnmous-product-eyebrow">{app.eyebrow[locale]}</span>
      <h3>{app.name}</h3>
      <p>{app.summary[locale]}</p>
      {children}
    </article>
  );
}

export function AlmaMark({ label = "ALMA" }: { label?: string }) {
  return <span className="alma-mark"><Command size={15} /><b>{label}</b><i /><Bot size={14} /></span>;
}
