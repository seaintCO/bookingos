import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/locale-provider";
import { normalizeLocale } from "@/lib/i18n";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Booking OS by SEAINT Intelligence", template: "%s · Booking OS" },
  description:
    "The bilingual customer-acquisition and estimate-booking system built for modern contractors.",
  other: { "codex-preview": "development" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale=normalizeLocale((await cookies()).get("booking_os_locale")?.value);
  return (
    <html lang={locale}>
      <body className={`${geist.variable} ${mono.variable}`}><LocaleProvider initialLocale={locale}>{children}</LocaleProvider></body>
    </html>
  );
}
