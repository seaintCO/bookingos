import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/locale-provider";
import { normalizeLocale } from "@/lib/i18n";
import { getAppUrl } from "@/lib/app-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase:new URL(getAppUrl()),
  title: { default: "AUTNMOUS · The autonomous business ecosystem", template: "%s · AUTNMOUS" },
  description:
    "A modular business ecosystem for websites, booking, operations, industry systems, and intelligent orchestration—developed by SEAINT Intelligence and powered by ALMA.",
  openGraph:{title:"AUTNMOUS · Control at the center. Intelligence in every system.",description:"Connect websites, booking, operations, and intelligent systems through one modular business ecosystem.",type:"website",siteName:"AUTNMOUS by SEAINT Intelligence"},
  twitter:{card:"summary_large_image",title:"AUTNMOUS · The connected business ecosystem",description:"Start with one system. Connect what comes next."},
  alternates:{canonical:"/",languages:{"en-US":"/?lang=en","es-US":"/?lang=es"}},
  other: { "codex-preview": "development" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale=normalizeLocale((await cookies()).get("booking_os_locale")?.value);
  return (
    <html lang={locale}>
      <body><LocaleProvider initialLocale={locale}>{children}</LocaleProvider></body>
    </html>
  );
}
