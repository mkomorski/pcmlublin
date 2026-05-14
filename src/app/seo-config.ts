import type { Metadata } from "next";

/**
 * Konfiguracja SEO – domena, domyślne opisy, dane organizacji.
 * W produkcji ustaw NEXT_PUBLIC_SITE_URL na faktyczną domenę.
 * Zawsze bez końcowego ukośnika (budowa URL-i i metadataBase).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pcmlublin.pl"
).replace(/\/+$/, "");

export const SITE_NAME = "PCM Oddział w Lublinie";

/**
 * Ścieżka kanoniczna względem domeny (z trailing slash — zgodnie z next.config).
 */
export function canonicalPath(route: string): string {
  const t = route.trim();
  if (!t || t === "/") return "/";
  return `/${t.replace(/^\/+|\/+$/g, "")}/`;
}

/** Metadane podstrony: link kanoniczny, Open Graph i Twitter per URL. */
export function buildPageMetadata(opts: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const { path, title, description } = opts;
  const canonical = canonicalPath(path);
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}

export const DEFAULT_DESCRIPTION =
  "Polskie Centrum Mediacji Oddział w Lublinie – mediacje sądowe i pozasądowe, Lublin. Mediatorzy, koszty mediacji, kontakt.";

export const ORGANIZATION = {
  name: "Polskie Centrum Mediacji Oddział w Lublinie",
  legalName: "Polskie Centrum Mediacji",
  url: SITE_URL,
  email: "biuro@pcmlublin.pl",
  telephone: "575762712",
  address: {
    streetAddress: "ul. Obrońców Pokoju 2A lok. 100",
    addressLocality: "Lublin",
    postalCode: "20-030",
    addressCountry: "PL",
  },
  sameAs: ["https://www.facebook.com/PolskieCentrumMediacjiOLublin"],
};
