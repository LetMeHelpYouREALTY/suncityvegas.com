export const siteConfig = {
  // Domain & SEO — matches Google Business Profile (kgmid /g/11krd1p4cz)
  // Maps title: “Sun City Summerlin 55+ Real Estate”; full GBP/citation name includes Homes by Dr. Jan Duffy
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN?.trim() || "suncityvegas.com",
  siteName: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
  /** Shorter Maps / Knowledge Graph display name */
  gbpShortName: "Sun City Summerlin 55+ Real Estate",
  siteTitle: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
  siteDescription:
    "Sun City Summerlin 55+ homes for sale in Las Vegas ZIP 89134 with Dr. Jan Duffy—buyer, seller, HOA, and relocation help for this Del Webb community. Golf Summerlin courses, three rec campuses, and 80+ clubs nearby. Call (702) 718-0043. Confirm fees and amenities with the association and live MLS.",
  
  // Location
  community: "Sun City Summerlin",
  city: "Las Vegas",
  state: "NV",
  zip: "89134",
  address: "9406 Del Webb Blvd, Las Vegas, NV 89134",
  streetAddress: "9406 Del Webb Blvd",

  // Canonical NAP (use for display and tel: links) – matches GBP
  phoneDisplay: "(702) 718-0043",
  phoneHref: "tel:+17027180043",
  phoneSmsHref: "sms:+17027180043",
  phoneE164: "+1-702-718-0043",

  // Agent Info
  agent: {
    name: "Dr. Jan Duffy",
    title: "Sun City Summerlin Specialist",
    license: "S.0197614.LLC",
    phone: {
      marketing: "(702) 718-0043",
      professional: "(702) 718-0043"
    },
    email: "DrDuffySells@SunCityVegas.com",
    photo: "/images/agent/dr-jan-duffy-mark.png",
    openingDate: "2013-09-20"
  },
  
  // Brokerage
  brokerage: {
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    shortName: "BHHS Nevada Properties",
    logo: "/images/logo/logo.jpg"
  },
  
  // Business Hours (matching GBP)
  hoursDisplay: "Daily 8:00 AM–8:00 PM",
  businessHours: {
    sunday: { open: "08:00", close: "20:00" },
    monday: { open: "08:00", close: "20:00" },
    tuesday: { open: "08:00", close: "20:00" },
    wednesday: { open: "08:00", close: "20:00" },
    thursday: { open: "08:00", close: "20:00" },
    friday: { open: "08:00", close: "20:00" },
    saturday: { open: "08:00", close: "20:00" }
  },
  // Google Maps pin for kgmid /g/11krd1p4cz (share.google/4rJ2ZUQZBJ9KM45Mh)
  geo: {
    latitude: "36.2105855",
    longitude: "-115.2988687",
  },
  
  // Theme Colors (Luxury ink + champagne)
  colors: {
    primary: "#1C1917",      // Ink charcoal
    secondary: "#B8A078",    // Soft bronze
    accent: "#57534E",       // Stone
    background: "#F7F6F4",   // Cool ivory
    text: "#141210",         // Near black
    highlight: "#C9A962"     // Champagne gold
  },
  
  // RealScout Configuration
  realscout: {
    agentEncodedId: "QWdlbnQtMjI1MDUw",
    communityId: "sun-city-summerlin"
  },
  
  // Google Business Profile — name/NAP must match listing exactly
  // Share: https://share.google/4rJ2ZUQZBJ9KM45Mh
  google: {
    profileShareUrl: "https://share.google/4rJ2ZUQZBJ9KM45Mh",
    reviewUrl: "https://g.page/r/CVIgC-30nTd3EAI/review",
    placeId: "ChIJg9rkzmSVyIARUiAL7fSdN3c",
    kgmid: "/g/11krd1p4cz",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sun+City+Summerlin+55%2B+Real+Estate+%7C+Homes+by+Dr.+Jan+Duffy&query_place_id=ChIJg9rkzmSVyIARUiAL7fSdN3c",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=9406+Del+Webb+Boulevard%2C+Las+Vegas%2C+NV+89134",
    /** Square mark used as LocalBusiness/Organization logo (GBP profile identity) */
    logoPath: "/images/agent/dr-jan-duffy-mark.png",
    /** Brokerage wordmark (parent org only — not the GBP business logo) */
    brokerageLogoPath: "/images/logo/logo.jpg",
  },

  // Social Links (matching GBP)
  social: {
    facebook: "https://www.facebook.com/DrJanDuffyRealtorCentennialHills/",
    instagram: "https://www.instagram.com/drjanduffy/",
    youtube: "https://www.youtube.com/@DrDuffy",
    linkedin: "https://www.linkedin.com/company/lvrmembers/",
    pinterest: "https://www.pinterest.com/bhhsluxury/",
    tiktok: "https://www.tiktok.com/@dr.janduffy",
    twitter: "https://x.com/drjanduffy"
  },

  // Community Stats — prefer “verify with HOA / Golf Summerlin” in UI copy
  communityStats: {
    /** Eighteen-hole layouts commonly cited; confirm current Golf Summerlin inventory */
    golfCourses: 3,
    recCenters: 3,
    clubs: "80+",
    pools: "Multiple",
    homes: "7,781",
    ageRestriction: "55+"
  },

  // Price Range (planning band — not a live MLS quote)
  priceRange: {
    min: "$300K",
    max: "$800K+",
    average: "$450K",
    asOfNote: "Planning estimates only; pull live MLS comps before pricing.",
  },

  /**
   * Domain-native identity for hyperlocal uniqueness.
   * Override via Vercel env: NEXT_PUBLIC_HYPERLOCAL_* / NEXT_PUBLIC_HYPERLOCAL_CONFIG.
   * Proofs must be WRONG on other Duffy domains—do not copy wholesale.
   */
  hyperlocal: resolveHyperlocalConfig(),
}

type HyperlocalProof = { label: string; detail: string };

type HyperlocalConfig = {
  primaryEntity: string;
  primaryZip: string;
  niche: string;
  domainPurpose: string;
  uniqueProofs: HyperlocalProof[];
};

const defaultHyperlocal: HyperlocalConfig = {
  primaryEntity: "Sun City Summerlin",
  primaryZip: "89134",
  niche: "55+ Del Webb active adult real estate",
  domainPurpose:
    "Buyer and seller representation inside Sun City Summerlin (Las Vegas ZIP 89134)—not a generic Las Vegas brokerage site.",
  uniqueProofs: [
    {
      label: "ZIP 89134 Del Webb inventory",
      detail:
        "About 7,781 single-family homes built roughly 1989–2002 in the Del Webb Sun City Summerlin footprint—confirm parcel and HOA village details on any offer.",
    },
    {
      label: "Three named rec campuses",
      detail:
        "Mountain Shadows, Desert Vista, and Pinnacle recreation campuses anchor clubs, pools, and fitness—access rules come from the association, not the MLS photo.",
    },
    {
      label: "Golf Summerlin adjacency",
      detail:
        "Highland Falls, Palm Valley, and Eagle Crest layouts serve residents; tee sheets and memberships are separate from base HOA dues—verify with Golf Summerlin.",
    },
    {
      label: "Red Rock + Downtown Summerlin proximity",
      detail:
        "Everyday trips commonly cite ~8 miles to Red Rock Canyon and ~3 miles to Downtown Summerlin—useful for 55+ lifestyle planning, not a school-district pitch.",
    },
    {
      label: "Dr. Jan Duffy on this domain",
      detail:
        "Sun City Summerlin Specialist at Homes by Dr. Jan Duffy—call (702) 718-0043 or DrDuffySells@SunCityVegas.com. Brokerage name and license appear in the footer.",
    },
  ],
};

function resolveHyperlocalConfig(): HyperlocalConfig {
  const fromJson = parseHyperlocalEnvJson(process.env.NEXT_PUBLIC_HYPERLOCAL_CONFIG);
  return {
    primaryEntity:
      process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ENTITY?.trim() ||
      fromJson?.primaryEntity ||
      defaultHyperlocal.primaryEntity,
    primaryZip:
      process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ZIP?.trim() ||
      fromJson?.primaryZip ||
      defaultHyperlocal.primaryZip,
    niche:
      process.env.NEXT_PUBLIC_HYPERLOCAL_NICHE?.trim() ||
      fromJson?.niche ||
      defaultHyperlocal.niche,
    domainPurpose: fromJson?.domainPurpose || defaultHyperlocal.domainPurpose,
    uniqueProofs:
      fromJson?.uniqueProofs?.length ? fromJson.uniqueProofs : defaultHyperlocal.uniqueProofs,
  };
}

function parseHyperlocalEnvJson(raw: string | undefined): Partial<HyperlocalConfig> | null {
  if (!raw?.trim()) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<HyperlocalConfig>;
    if (parsed.uniqueProofs && !Array.isArray(parsed.uniqueProofs)) {
      return { ...parsed, uniqueProofs: undefined };
    }
    return parsed;
  } catch {
    return null;
  }
}

export type SiteConfig = typeof siteConfig;
