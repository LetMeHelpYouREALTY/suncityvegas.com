import Script from "next/script";
import { siteConfig } from "@/lib/site-config";
import { cfAbsoluteImage } from "@/lib/cf-image";

/**
 * Sitewide entity graph for SEO / GEO / AEO.
 * Inspired by sparse “hub” linking (FFT divide-and-reuse): one @id per real-world
 * entity, referenced elsewhere—never duplicate conflicting NAP blobs.
 * Math breakthroughs do not change Google ranking; accurate entities do.
 */
export default function SchemaMarkup() {
  const baseUrl = `https://www.${siteConfig.domain}`;
  const logoUrl = cfAbsoluteImage(siteConfig.google.logoPath, baseUrl);

  const graph = [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: siteConfig.siteName,
      alternateName: [
        siteConfig.gbpShortName,
        "Sun City Vegas Real Estate",
        "Homes by Dr. Jan Duffy",
      ],
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
        width: 180,
        height: 180,
      },
      image: logoUrl,
      telephone: siteConfig.phoneE164,
      email: siteConfig.agent.email,
      foundingDate: siteConfig.agent.openingDate,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.streetAddress,
        addressLocality: siteConfig.city,
        addressRegion: siteConfig.state,
        postalCode: siteConfig.zip,
        addressCountry: "US",
      },
      sameAs: [
        siteConfig.google.profileShareUrl,
        siteConfig.google.mapsUrl,
        siteConfig.social.facebook,
        siteConfig.social.instagram,
        siteConfig.social.linkedin,
        siteConfig.social.youtube,
        siteConfig.social.pinterest,
        siteConfig.social.tiktok,
        siteConfig.social.twitter,
      ],
      parentOrganization: {
        "@type": "Organization",
        name: siteConfig.brokerage.name,
        logo: cfAbsoluteImage(siteConfig.google.brokerageLogoPath, baseUrl),
      },
      employee: { "@id": `${baseUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteConfig.agent.name,
      jobTitle: siteConfig.agent.title,
      worksFor: { "@id": `${baseUrl}/#organization` },
      url: `${baseUrl}/about`,
      image: cfAbsoluteImage(siteConfig.agent.photo, baseUrl),
      telephone: siteConfig.phoneE164,
      email: siteConfig.agent.email,
      sameAs: [
        siteConfig.google.profileShareUrl,
        siteConfig.social.facebook,
        siteConfig.social.instagram,
        siteConfig.social.linkedin,
        siteConfig.social.youtube,
        siteConfig.social.twitter,
      ],
      knowsAbout: [
        "Sun City Summerlin",
        "55+ active adult communities",
        "Las Vegas real estate",
        "HOA document review",
        "Retirement relocation",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Real Estate License",
        credentialNumber: siteConfig.agent.license,
        recognizedBy: {
          "@type": "Organization",
          name: "Nevada Real Estate Division",
        },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: siteConfig.siteName,
      url: baseUrl,
      publisher: { "@id": `${baseUrl}/#organization` },
      about: { "@id": `${baseUrl}/#community` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${baseUrl}/homes-for-sale?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Place",
      "@id": `${baseUrl}/#community`,
      name: "Sun City Summerlin",
      description:
        "Del Webb 55+ active adult community in Las Vegas, NV 89134 with multiple golf courses, recreation centers, and resident clubs. Confirm current course and amenity details with Golf Summerlin and the community association.",
      url: `${baseUrl}/community`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Las Vegas",
        addressRegion: "NV",
        postalCode: "89134",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.geo.latitude,
        longitude: siteConfig.geo.longitude,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${baseUrl}/#webpage`,
      url: `${baseUrl}/`,
      name: siteConfig.siteTitle,
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: [
        { "@id": `${baseUrl}/#community` },
        { "@id": `${baseUrl}/#organization` },
      ],
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: logoUrl,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["[data-aeo-answer]", "h1"],
      },
    },
  ];

  const entityGraph = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <Script
      id="entity-graph-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(entityGraph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
