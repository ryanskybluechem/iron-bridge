import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ironbridgesolution.com"
).replace(/\/$/, "");

export const SITE_NAME = "Iron Bridge Solutions";
export const OG_IMAGE_URL = `${SITE_URL}/opengraph-image`;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DAVID_YOUNG_ID = `${SITE_URL}/team#david-young`;
export const DAVID_EDWARDS_ID = `${SITE_URL}/team#david-edwards`;

export const FIRM = {
  name: SITE_NAME,
  legalName: "Iron Bridge Solutions",
  url: SITE_URL,
  telephone: "+1-801-389-6558",
  secondaryTelephone: "+1-801-499-6824",
  email: "dyoung@ironbridgesolution.com",
  secondaryEmail: "dedwards@ironbridgesolution.com",
  streetAddress: "205 26th Street STE 24",
  addressLocality: "Ogden",
  addressRegion: "UT",
  postalCode: "84401",
  addressCountry: "US",
  latitude: 41.2184,
  longitude: -111.9758,
  tagline: "Know sooner. Pay less. Keep more.",
  description:
    "Iron Bridge Solutions is a proactive tax strategy and financial planning firm in Ogden, Utah serving business owners, executives, and real estate investors across Utah, the Mountain West, and nationwide. Every engagement starts with a forward tax projection built before December 31.",
} as const;

export interface FaqItem {
  q: string;
  a: string;
}

export const HOMEPAGE_FAQ: FaqItem[] = [
  {
    q: "Do I have to leave my CPA?",
    a: "No. If you are happy with your CPA, great, we can work right alongside them. We start with the forward-looking tax projection, quantify the projected liability, model the options and help coordinate execution. If your current CPA relationship is not giving you the proactive planning you want, Iron Bridge can also become your tax team, combining tax preparation, projections, planning and implementation in one coordinated relationship.",
  },
  {
    q: "When does it become too late for year-end tax planning?",
    a: "Most of the meaningful moves have to be executed before December 31, and several need lead time before that to fund, close, or place an asset in service. After the year closes, the return mostly records decisions that were already made.",
  },
  {
    q: "What does a tax strategy engagement cost?",
    a: "The first review is free. If there is real opportunity, we scope the engagement and quote it before any work starts, so you can weigh the fee against the projected savings.",
  },
  {
    q: "What kind of business owners and income levels benefit most from Iron Bridge?",
    a: "Iron Bridge works primarily with profitable business owners, multi-entity operators, high-income executives, and real estate investors, typically at $500K+ in annual income or preparing for a major real estate sale or M&A exit, where conventional deductions are phased out and stacked, multi-layer planning creates substantial savings.",
  },
  {
    q: "How is Iron Bridge different from a traditional CPA firm?",
    a: "Most traditional CPA firms focus on compliance, documenting last year's numbers in March or April after the planning window has already closed. Iron Bridge starts with a forward tax projection while the year is still open, then brings tax, real estate, commercial lending, M&A, and licensed securities experience together under one roof so strategies are modeled and executed before year-end.",
  },
  {
    q: "Does Iron Bridge only work with clients in Ogden and Utah?",
    a: "No. Iron Bridge Solutions is headquartered at 205 26th Street STE 24 in Ogden, Utah, and serves business owners across the Wasatch Front, Salt Lake City, Utah, the Mountain West, and nationwide across the United States.",
  },
  {
    q: "How do you model strategies like cost segregation, 1031 DSTs, and energy investments together?",
    a: "Every strategy is modeled inside one unified forward tax projection rather than pitched in isolation. We quantify tax saved, cash required, placed-in-service or 45/180-day deadlines, debt covenants, and accredited-investor suitability side by side so you only execute moves that improve your total financial picture.",
  },
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  robots,
  absoluteTitle = false,
  imageUrl,
  useRouteOgImage = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  robots?: Metadata["robots"];
  absoluteTitle?: boolean;
  imageUrl?: string;
  /** When true, omit explicit images so Next.js auto-wires the colocated opengraph-image/twitter-image route. */
  useRouteOgImage?: boolean;
}): Metadata {
  const canonical = path === "/" ? "/" : path.replace(/\/$/, "");
  const fullUrl = canonical === "/" ? `${SITE_URL}/` : `${SITE_URL}${canonical}`;
  const ogTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const resolvedImage = imageUrl || OG_IMAGE_URL;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: ogTitle,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(!useRouteOgImage
        ? {
            images: [
              {
                url: resolvedImage,
                width: 1200,
                height: 630,
                alt: ogTitle,
              },
            ],
          }
        : {}),
      ...(type === "article"
        ? {
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
            ...(authors ? { authors } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      ...(!useRouteOgImage ? { images: [resolvedImage] } : {}),
    },
  };
}

export const PARTNER_SCHEMAS = {
  davidYoung: {
    "@type": "Person",
    "@id": DAVID_YOUNG_ID,
    name: "David Young, MBA",
    alternateName: "Dave Young",
    jobTitle: "Managing Partner & Co-Founder",
    email: "mailto:dyoung@ironbridgesolution.com",
    telephone: "+1-801-389-6558",
    image: `${SITE_URL}/team/david-young.jpg`,
    url: `${SITE_URL}/team#david-young`,
    worksFor: { "@id": ORG_ID },
    description:
      "Co-Founder and Managing Partner at Iron Bridge Solutions. Underwrote over $600M in commercial loans, worked on U.S. Air Force acquisitions, founded and scaled an energy company to $75M+ in sales, and develops real estate.",
    knowsAbout: [
      "Forward tax projections",
      "Real estate tax strategy",
      "Cost segregation",
      "Commercial lending and underwriting",
      "Energy tax strategies",
      "Business owner tax mitigation",
    ],
  },
  davidEdwards: {
    "@type": "Person",
    "@id": DAVID_EDWARDS_ID,
    name: "David Edwards, MBA",
    jobTitle: "Managing Partner & Co-Founder",
    email: "mailto:dedwards@ironbridgesolution.com",
    telephone: "+1-801-499-6824",
    image: `${SITE_URL}/team/david-edwards.jpg`,
    url: `${SITE_URL}/team#david-edwards`,
    worksFor: { "@id": ORG_ID },
    description:
      "Co-Founder and Managing Partner at Iron Bridge Solutions. Series 7 licensed tax strategist with an MBA, 14 years in public accounting covering $4B+ in client revenue, ~$200M in financing, $150M+ in M&A, and prior CFO experience through a private equity exit.",
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "Master of Business Administration (MBA)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "FINRA Series 7 License",
      },
    ],
    knowsAbout: [
      "Entity structure and S-Corporation compensation design",
      "Qualified Business Income (Section 199A) planning",
      "M&A and liquidity event tax planning",
      "1031 exchanges and Delaware Statutory Trusts (DST)",
      "Fractional CFO and capital strategy",
      "Cash balance and qualified retirement plan design",
    ],
  },
} as const;

export function organizationGraph({
  reviews = [],
}: {
  reviews?: Array<{ author: string; role: string; body: string }>;
} = {}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["FinancialService", "AccountingService"],
        "@id": ORG_ID,
        name: FIRM.name,
        legalName: FIRM.legalName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/iron-bridge-wordmark.svg`,
        },
        image: OG_IMAGE_URL,
        description: FIRM.description,
        slogan: FIRM.tagline,
        telephone: FIRM.telephone,
        email: FIRM.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: FIRM.streetAddress,
          addressLocality: FIRM.addressLocality,
          addressRegion: FIRM.addressRegion,
          postalCode: FIRM.postalCode,
          addressCountry: FIRM.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: FIRM.latitude,
          longitude: FIRM.longitude,
        },
        areaServed: [
          { "@type": "City", name: "Ogden", containedInPlace: { "@type": "State", name: "Utah" } },
          { "@type": "City", name: "Salt Lake City", containedInPlace: { "@type": "State", name: "Utah" } },
          { "@type": "State", name: "Utah" },
          { "@type": "AdministrativeArea", name: "Mountain West" },
          { "@type": "Country", name: "United States" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            name: "David Young, MBA",
            telephone: "+1-801-389-6558",
            email: "dyoung@ironbridgesolution.com",
            areaServed: "US",
            availableLanguage: "English",
          },
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            name: "David Edwards, MBA",
            telephone: "+1-801-499-6824",
            email: "dedwards@ironbridgesolution.com",
            areaServed: "US",
            availableLanguage: "English",
          },
        ],
        founder: [{ "@id": DAVID_YOUNG_ID }, { "@id": DAVID_EDWARDS_ID }],
        knowsAbout: [
          "Forward Tax Projections",
          "Proactive Business Tax Strategy",
          "Real Estate Cost Segregation",
          "Bonus Depreciation (IRC Section 168(k))",
          "1031 Like-Kind Exchanges",
          "Delaware Statutory Trusts (DST)",
          "Entity Structure and S-Corporation Reasonable Compensation",
          "Qualified Business Income Deduction (IRC Section 199A)",
          "Cash Balance and Qualified Retirement Plans",
          "Regulated Energy Tax Strategies",
          "Mergers and Acquisitions (M&A) Tax Planning",
          "Fractional CFO and Capital Strategy",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Iron Bridge Tax & Financial Strategy Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Real Estate & Cost Segregation Tax Strategy",
                url: `${SITE_URL}/strategies/real-estate-cost-seg`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "1031 Exchange to Delaware Statutory Trust (DST) Coordination",
                url: `${SITE_URL}/strategies/1031-dst`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Entity Structure & Owner Compensation Design",
                url: `${SITE_URL}/strategies/entity-compensation`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Regulated Securities-Based Energy Tax Strategies",
                url: `${SITE_URL}/strategies/energy-strategies`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "M&A & Liquidity Event Tax Planning",
                url: `${SITE_URL}/strategies/ma-liquidity`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Capital & Fractional CFO Strategy",
                url: `${SITE_URL}/strategies/capital-cfo-strategy`,
              },
            },
          ],
        },
        ...(reviews.length > 0
          ? {
              review: reviews.map((r) => ({
                "@type": "Review",
                author: {
                  "@type": "Person",
                  name: r.author,
                  jobTitle: r.role,
                },
                reviewBody: r.body,
                itemReviewed: { "@id": ORG_ID },
              })),
            }
          : {}),
      },
      PARTNER_SCHEMAS.davidYoung,
      PARTNER_SCHEMAS.davidEdwards,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: FIRM.name,
        url: SITE_URL,
        description: FIRM.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
    ],
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.a,
      },
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
  audience = "High-income business owners, executives, and real estate investors",
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audience?: string;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    serviceType,
    provider: {
      "@type": "FinancialService",
      "@id": ORG_ID,
      name: FIRM.name,
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "State", name: "Utah" },
      { "@type": "Country", name: "United States" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: audience,
    },
  };
}

export function webAppJsonLd({
  name,
  description,
  path,
  featureList,
}: {
  name: string;
  description: string;
  path: string;
  featureList: string[];
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name,
    description,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList,
    provider: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: FIRM.name,
      url: SITE_URL,
    },
  };
}

export function howToJsonLd({
  name,
  description,
  path,
  steps,
}: {
  name: string;
  description: string;
  path: string;
  steps: Array<{ name: string; text: string }>;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    url,
    step: steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}
