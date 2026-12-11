import type { Metadata, Viewport } from "next";

import { siteConfig, siteUrl } from "@/config/site";
import type { TownPageData } from "@/data/town-pages";

export const townViewport: Viewport = {
  themeColor: "#ffffff",
};

export function buildTownMetadata(data: TownPageData): Metadata {
  const pageUrl = `${siteUrl}${data.route}`;
  const ogImageUrl = `${siteUrl}/og-image.jpg`;

  return {
    metadataBase: new URL(siteUrl),
    title: data.seo.title,
    description: data.seo.description,
    keywords: data.seo.keywords,
    authors: [{ name: siteConfig.business.name }],
    creator: siteConfig.business.name,
    publisher: siteConfig.business.name,
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: pageUrl,
    },
    referrer: "strict-origin-when-cross-origin",
    openGraph: {
      type: "website",
      title: data.seo.ogTitle,
      description: data.seo.ogDescription,
      url: pageUrl,
      siteName: siteConfig.business.name,
      locale: "en_US",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: data.seo.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.seo.twitterTitle,
      description: data.seo.twitterDescription,
      images: [ogImageUrl],
    },
  };
}

export function buildTownSchema(data: TownPageData) {
  const pageUrl = `${siteUrl}${data.route}`;
  const ogImageUrl = `${siteUrl}/og-image.jpg`;
  const townLabel = `${data.townName}, ${data.state}`;

  const offerCatalogItems = [
    `Roof Repair in ${data.townName} ${data.state}`,
    `Roof Replacement in ${data.townName} ${data.state}`,
    "Roof Removal and Tear-Off",
    "Flat Roofing Installation and Repair",
    "Slate Roofing Installation and Repair",
    "Emergency Roof Repair",
    "Chimney Repair",
    "Siding Installation",
    "Gutter Installation",
    "Exterior Carpentry",
    "Dormer Installation",
    "Home Additions",
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: data.seo.title,
        description: data.seo.description,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          name: siteConfig.business.name,
          url: `${siteUrl}/`,
        },
        about: {
          "@id": `${pageUrl}#local-contractor`,
        },
      },
      {
        "@type": "RoofingContractor",
        "@id": `${pageUrl}#local-contractor`,
        name: siteConfig.business.name,
        url: `${siteUrl}/`,
        email: siteConfig.email,
        telephone: `+1-${siteConfig.phones.english}`,
        image: ogImageUrl,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+1-${siteConfig.phones.english}`,
            contactType: "customer service",
            availableLanguage: "English",
          },
          {
            "@type": "ContactPoint",
            telephone: `+1-${siteConfig.phones.spanish}`,
            contactType: "customer service",
            availableLanguage: "Spanish",
          },
        ],
        areaServed: {
          "@type": "City",
          name: data.townName,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "New Jersey",
          },
        },
        description: data.seo.schemaDescription,
        knowsLanguage: ["English", "Spanish"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Roofing and Exterior Improvement Services in ${data.townName} ${data.state}`,
          itemListElement: offerCatalogItems.map((serviceName) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: serviceName,
              areaServed: townLabel,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${data.townName}, ${data.state}`,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: data.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}
