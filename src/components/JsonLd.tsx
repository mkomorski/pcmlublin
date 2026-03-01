import { ORGANIZATION, SITE_URL } from "@/app/seo-config";

/**
 * Dane strukturalne JSON-LD (Organization + LocalBusiness) dla SEO.
 */
export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: ORGANIZATION.name,
        url: ORGANIZATION.url,
        email: ORGANIZATION.email,
        telephone: ORGANIZATION.telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress: ORGANIZATION.address.streetAddress,
          addressLocality: ORGANIZATION.address.addressLocality,
          postalCode: ORGANIZATION.address.postalCode,
          addressCountry: ORGANIZATION.address.addressCountry,
        },
        sameAs: ORGANIZATION.sameAs,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: ORGANIZATION.name,
        image: `${SITE_URL}/img/logo.png`,
        url: ORGANIZATION.url,
        telephone: ORGANIZATION.telephone,
        email: ORGANIZATION.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: ORGANIZATION.address.streetAddress,
          addressLocality: ORGANIZATION.address.addressLocality,
          postalCode: ORGANIZATION.address.postalCode,
          addressCountry: ORGANIZATION.address.addressCountry,
        },
        priceRange: "$$",
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: ORGANIZATION.name,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "pl-PL",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
