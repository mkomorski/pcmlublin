/**
 * Konfiguracja SEO – domena, domyślne opisy, dane organizacji.
 * W produkcji ustaw NEXT_PUBLIC_SITE_URL na faktyczną domenę.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pcmlublin.pl";

export const SITE_NAME = "PCM Oddział w Lublinie";

export const DEFAULT_DESCRIPTION =
  "Polskie Centrum Mediacji Oddział w Lublinie – mediacje sądowe i pozasądowe, Lublin. Mediatorzy, koszty mediacji, kontakt.";

export const ORGANIZATION = {
  name: "Polskie Centrum Mediacji Oddział w Lublinie",
  legalName: "Polskie Centrum Mediacji",
  url: SITE_URL,
  email: "pcmlublin1@mediator.org.pl",
  telephone: "+48692074422",
  address: {
    streetAddress: "ul. Obrońców Pokoju 2A lok. 100",
    addressLocality: "Lublin",
    postalCode: "20-030",
    addressCountry: "PL",
  },
  sameAs: ["https://www.facebook.com/PolskieCentrumMediacjiOLublin/"],
};
