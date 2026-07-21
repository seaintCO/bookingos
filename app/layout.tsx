import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/locale-provider";
import { normalizeLocale } from "@/lib/i18n";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase:new URL(process.env.NEXT_PUBLIC_APP_URL||"https://bookingos.seaintelligence.com"),
  title: { default: "Booking OS · Contractor Booking and Office System", template: "%s · Booking OS" },
  description:
    "Run the customer journey with a bilingual contractor booking, qualification, estimating, and team workflow system.",
  openGraph:{title:"Booking OS · Run the customer journey",description:"Try the interactive bilingual Booking OS contractor workflow and book a consultation.",type:"website",siteName:"Booking OS by SEAINT Intelligence"},
  alternates:{canonical:"/",languages:{"en-US":"/?lang=en","es-US":"/?lang=es"}},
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
