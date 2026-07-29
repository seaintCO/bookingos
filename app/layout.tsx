import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/locale-provider";
import { normalizeLocale } from "@/lib/i18n";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase:new URL(process.env.NEXT_PUBLIC_APP_URL||"https://seaintbooking.com"),
  title: { default: "SEAINT Booking · Finished Websites and Booking Systems", template: "%s · SEAINT Booking" },
  description:
    "Professionally prepared bilingual websites from $99 and complete booking platforms from $999, powered by Booking OS.",
  openGraph:{title:"SEAINT Booking · Your website should win the job",description:"Choose a design and let SEAINT prepare the technology, website, booking, hosting, and support.",type:"website",siteName:"SEAINT Booking by SEAINT Intelligence"},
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
