import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import CalendlyButton from "@components/CalendlyButton";
import SchemaMarkup from "@components/SchemaMarkup";
import GbpSiteChrome from "@components/GbpSiteChrome";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";
import { cfAbsoluteImage } from "@/lib/cf-image";

/** Refined sans for body — luxury editorial feel without Inter defaults */
const inter = Outfit({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Classic display serif for headlines — fewer weights = less font bytes on mobile LCP */
const playfair = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suncityvegas.com"),
  title: {
    default: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
    template: "%s | Sun City Summerlin | Dr. Jan Duffy",
  },
  description:
    "Find your dream 55+ retirement home in Sun City Summerlin, Las Vegas, with Dr. Jan Duffy, licensed since 2008 · 35 years in Las Vegas. Dr. Duffy has helped countless retirees discover the perfect home. Call (702) 718-0043.",
  keywords: [
    "Sun City Summerlin",
    "Sun City Summerlin homes for sale",
    "Sun City Summerlin 55+ community homes for sale",
    "Sun City Summerlin Las Vegas NV 89134 homes for sale",
    "Sun City Summerlin home rentals",
    "Del Webb",
    "Del Webb Las Vegas",
    "Del Webb Summerlin",
    "Del Webb Las Vegas Summerlin",
    "Del Webb in Summerlin",
    "Del Webb Summerlin homes for sale",
    "Del Webb senior living communities",
    "Del Webb Sun City Summerlin rentals",
    "HOA Sun City Del Webb",
    "HOA for Sun City Del Webb",
    "Sun City Summerlin NV 55+ for sale",
    "Sun City Del Webb Las Vegas links magazine",
    "Vegas Strong Del Webb Sun City Summerlin applications",
    "55+ community Las Vegas",
    "55 and over communities in Las Vegas for sale",
    "active adult community",
    "senior living Las Vegas",
    "Dr. Jan Duffy",
    "REALTOR",
    "Las Vegas 55+ homes",
    "retirement community Las Vegas",
    "golf course homes Las Vegas",
    "Summerlin real estate",
  ],
  authors: [{ name: "Dr. Jan Duffy" }],
  creator: "Dr. Jan Duffy",
  publisher: "Berkshire Hathaway HomeServices Nevada Properties",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.suncityvegas.com/",
    siteName: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
    title: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
    description:
      "Find your dream 55+ retirement home in Sun City Summerlin, Las Vegas, with Dr. Jan Duffy, licensed since 2008 · 35 years in Las Vegas. Call (702) 718-0043.",
    images: [
      {
        url: cfAbsoluteImage("/images/hero/hero-bg.jpg"),
        width: 1200,
        height: 630,
        alt: "Sun City Summerlin community with mountain views",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
    description:
      "Find your dream 55+ retirement home in Sun City Summerlin. Dr. Jan Duffy—licensed since 2008 · 35 years in Las Vegas. Call (702) 718-0043.",
    images: [cfAbsoluteImage("/images/hero/hero-bg.jpg")],
    creator: "@drjanduffy",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    // Use trailing slash for root so Google's chosen canonical matches (fixes "Duplicate, Google chose different canonical than user")
    canonical: "https://www.suncityvegas.com/",
    languages: {
      "x-default": "https://www.suncityvegas.com/",
    },
  },
  verification: {
    // Add Google Search Console verification code here when available
    // google: "your-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const baseUrl = `https://www.${siteConfig.domain}`;

  // LocalBusiness Schema for Google Business Profile (matches GBP) – NAP from siteConfig
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    "@id": `${baseUrl}/#agent`,
    employee: { "@id": `${baseUrl}/#person` },
    parentOrganization: { "@id": `${baseUrl}/#organization` },
    name: siteConfig.siteName,
    alternateName: [
      siteConfig.gbpShortName,
      "Sun City Vegas Real Estate",
      "Homes by Dr. Jan Duffy",
    ],
    description: siteConfig.siteDescription,
    image: cfAbsoluteImage(siteConfig.google.logoPath, baseUrl),
    logo: cfAbsoluteImage(siteConfig.google.logoPath, baseUrl),
    url: `${baseUrl}/`,
    telephone: siteConfig.phoneE164,
    email: siteConfig.agent.email,
    foundingDate: siteConfig.agent.openingDate,
    address: {
      "@type": "PostalAddress",
      streetAddress: "9406 Del Webb Blvd",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.zip,
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "State", name: "Nevada", addressCountry: "US" },
      { "@type": "City", name: "Las Vegas", addressRegion: "NV" },
      { "@type": "City", name: "Henderson", addressRegion: "NV" },
      { "@type": "AdministrativeArea", name: "Clark County", addressRegion: "NV" },
      { "@type": "Place", name: "Sun City Summerlin", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", postalCode: "89134" } },
      { "@type": "Place", name: "Centennial Hills", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV" } },
      { "@type": "Place", name: "Providence", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV" } },
      { "@type": "Place", name: "Skye Canyon", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV" } },
      { "@type": "Place", name: "Kyle Canyon", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV" } },
      { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", postalCode: "89122" },
      { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", postalCode: "89135" },
      { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", postalCode: "89138" },
      { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", postalCode: "89166" },
      { "@type": "PostalAddress", addressLocality: "North Las Vegas", addressRegion: "NV", postalCode: "89084" },
      { "@type": "PostalAddress", addressLocality: "Henderson", addressRegion: "NV", postalCode: "89052" },
      { "@type": "Place", name: "Anthem", address: { "@type": "PostalAddress", addressLocality: "Henderson", addressRegion: "NV", postalCode: "89052" } },
      { "@type": "Place", name: "Lake Las Vegas", address: { "@type": "PostalAddress", addressLocality: "Henderson", addressRegion: "NV", postalCode: "89011" } },
      { "@type": "City", name: "North Las Vegas", addressRegion: "NV" },
      { "@type": "Place", name: "Meadows", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV" } },
      { "@type": "Place", name: "Providence", address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV" } },
      { "@type": "Place", name: "MacDonald Ranch", address: { "@type": "PostalAddress", addressLocality: "Henderson", addressRegion: "NV" } },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.google.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
    accessibilityFeature: ["WheelchairAccessibleEntrance", "WheelchairAccessibleSeating", "WheelchairAccessibleRestroom", "WheelchairAccessibleParking"],
    knowsLanguage: ["English", "Spanish", "American Sign Language", "Arabic", "Cantonese", "Filipino"],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free parking lot", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible seating", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible restroom", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible parking lot", value: true },
      { "@type": "LocationFeatureSpecification", name: "Gender-neutral restroom", value: true },
      { "@type": "LocationFeatureSpecification", name: "Online appointments", value: true },
      { "@type": "LocationFeatureSpecification", name: "Onsite services available", value: true },
      { "@type": "LocationFeatureSpecification", name: "Appointment not required", value: true },
      { "@type": "LocationFeatureSpecification", name: "Veteran-owned business", value: true },
      { "@type": "LocationFeatureSpecification", name: "Women-owned business", value: true },
      { "@type": "LocationFeatureSpecification", name: "LGBTQ+ friendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Transgender safespace", value: true },
    ],
    priceRange: "$$",
    paymentAccepted: "Cash, Check, Credit Card, Financing",
    currenciesAccepted: "USD",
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Real Estate Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `https://www.suncityvegas.com/services/${service.slug}`,
          description: service.answer,
        },
      })),
    },
    knowsAbout: [
      "Sun City Summerlin",
      "55+ Active Adult Communities",
      "Las Vegas Real Estate",
      "Summerlin Real Estate",
      "Senior Living",
      "Retirement Homes",
      "Golf Course Communities",
    ],
    memberOf: {
      "@type": "Organization",
      name: "Berkshire Hathaway HomeServices Nevada Properties",
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Real Estate License",
      credentialNumber: "S.0197614.LLC",
      recognizedBy: {
        "@type": "Organization",
        name: "Nevada Real Estate Division",
      },
    },
  };

  // Place Schema for Local SEO (Community Location)
  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": "https://www.suncityvegas.com/#community",
    name: "Sun City Summerlin",
    description:
      "Del Webb 55+ active adult community in Las Vegas, NV 89134 with multiple Golf Summerlin courses, recreation campuses, and 80+ clubs. Confirm current amenity details with the association.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9406 Del Webb Blvd",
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
    url: "https://www.suncityvegas.com/",
    image: cfAbsoluteImage("/images/hero/hero-bg.jpg"),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Golf Courses", value: "4" },
      { "@type": "LocationFeatureSpecification", name: "Recreation Centers", value: "3" },
      { "@type": "LocationFeatureSpecification", name: "Clubs & Activities", value: "80+" },
      { "@type": "LocationFeatureSpecification", name: "Swimming Pools", value: "Multiple" },
      { "@type": "LocationFeatureSpecification", name: "Age Restriction", value: "55+" },
      { "@type": "LocationFeatureSpecification", name: "Total Homes", value: "7,781" },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Preconnect/dns-prefetch only for third parties we load (fonts via next/font, no Google Fonts network) */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        {/* Google Analytics - lazyOnload so it doesn't compete for bandwidth during LCP */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NHQBT9NYXR"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NHQBT9NYXR');
          `}
        </Script>
        {/* Calendly CSS/script load on first user click (see CalendlyButton) - no head requests */}
        {/* Structured Data - Consolidated Schema Markup */}
        <SchemaMarkup />
        {/* Structured Data - LocalBusiness (Google Business Profile) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
          }}
        />
        {/* Structured Data - Place (Local SEO) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(placeSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {/* Google Tag — lazyOnload so it does not compete with LCP/TBT */}
        {process.env.NEXT_PUBLIC_GOOGLE_TAG_ID && (
          <>
            <Script
              id="google-tag"
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-tag-config" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}');
              `}
            </Script>
          </>
        )}
        {/* Facebook Pixel — deferred until after load */}
        {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
          <Script id="facebook-pixel" strategy="lazyOnload">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}
        {/* RealScout Widget Styles - Global styles for all widgets */}
        <style dangerouslySetInnerHTML={{
          __html: `
            realscout-office-listings {
              --rs-listing-divider-color: #1C1917;
              width: 100%;
            }
            realscout-home-value {
              --rs-hvw-background-color: #F7F6F4;
              --rs-hvw-title-color: #141210;
              --rs-hvw-subtitle-color: rgba(20, 18, 16, 0.6);
              --rs-hvw-primary-button-text-color: #ffffff;
              --rs-hvw-primary-button-color: #1C1917;
              --rs-hvw-secondary-button-text-color: #1C1917;
              --rs-hvw-secondary-button-color: #ffffff;
              --rs-hvw-widget-width: auto;
            }
          `
        }} />
        {/* Calendly Floating Button - Custom styled button */}
        <CalendlyButton />
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        {children}
        {/* GBP visit + footer on every route (share.google profile) */}
        <GbpSiteChrome />
        <Analytics />
        <SpeedInsights />
        {/* Ads + FUB after window load to cut mobile TBT (PSI: ~340ms third-party block) */}
        <Script src="/ads-conversions.js" strategy="lazyOnload" />
        <Script id="fub-widget-tracker" strategy="lazyOnload">{`
if(location.hostname.slice(-11)!==".vercel.app"&&location.hostname!=="localhost"){(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
{(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
(t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
e.parentNode.insertBefore(t,e);})
(window,"https://widgetbe.com/agent",document,"widgetTracker");
window.widgetTracker("create", "WT-XQHVYQWW");
window.widgetTracker("send", "pageview");}
        `}</Script>
</body>
    </html>
  );
}

