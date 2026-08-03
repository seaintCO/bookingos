import type { Metadata } from "next";

const DEFAULT_APP_URL = "https://autnmous.com";

export function getAppUrl() {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!configured) return DEFAULT_APP_URL;

  try {
    return new URL(configured).toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_APP_URL;
  }
}

export function absoluteAppUrl(path = "/") {
  return new URL(path, `${getAppUrl()}/`).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = absoluteAppUrl(path);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "AUTNMOUS by SEAINT Intelligence",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

