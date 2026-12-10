import type { Metadata, Viewport } from "next";
import Script from "next/script";

import { siteConfig, siteUrl } from "@/config/site";

const pagePath = "/blog/roof-repair-vs-roof-replacement-nj";
const pageUrl = `${siteUrl}${pagePath}`;
const imageUrl = `${siteUrl}/blog/roof-repair-vs-roof-replacement-nj.webp`;
const title = "Roof Repair vs Roof Replacement in NJ | Gutama Home Improvement";
const headline =
    "Roof Repair vs. Roof Replacement: Which Is Better for New Jersey Homeowners?";
const description =
    "Compare roof repair vs roof replacement in NJ. Learn the warning signs, costs, and best roofing solutions for your Essex County home.";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
        "roof repair vs roof replacement",
        "roof repair NJ",
        "roof replacement NJ",
        "roofing contractor Essex County NJ",
        "roof repair cost NJ",
        "roof replacement signs",
        "residential roofing New Jersey",
    ],
    authors: [{ name: siteConfig.business.name }],
    creator: siteConfig.business.name,
    publisher: siteConfig.business.name,
    robots: { index: true, follow: true },
    alternates: { canonical: pageUrl },
    referrer: "strict-origin-when-cross-origin",
    openGraph: {
        type: "article",
        title,
        description:
            "Not sure whether to repair or replace your roof in New Jersey? Compare costs, warning signs, and roofing options for your home.",
        url: pageUrl,
        siteName: siteConfig.business.name,
        images: [
            {
                url: imageUrl,
                width: 1024,
                height: 576,
                alt: "Roofer repairing a flat roof by installing and sealing roofing membrane.",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description:
            "Discover whether roof repair or replacement is right for your New Jersey home. Explore warning signs, costs, and expert roofing advice.",
        images: [imageUrl],
    },
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const faqQuestions: [string, string][] = [
        [
            "Is it cheaper to repair a roof or replace it?",
            "A localized roof repair generally costs less upfront than replacing an entire roofing system. However, repeated repairs on a deteriorating roof can increase long-term expenses. The best choice depends on the extent of damage, material condition, and expected remaining service life.",
        ],
        [
            "How do I know if my roof needs repair or replacement?",
            "Look for missing shingles, recurring leaks, widespread granule loss, sagging sections, and visible deterioration. These signs do not automatically confirm that replacement is necessary. A professional inspection can determine whether localized repairs will adequately address the problem.",
        ],
        [
            "Can a roof leak be repaired without replacing the entire roof?",
            "Yes. Many leaks result from localized issues such as damaged flashing, loose shingles, or problems around roof penetrations. When the surrounding roofing system is in good condition, repairing the affected area may resolve the issue.",
        ],
        [
            "How long does a roof replacement take?",
            "Many residential roof replacements can be completed within a few days, but the timeline depends on roof size, design, material, weather, accessibility, and hidden damage. Your contractor should provide a project schedule before work begins.",
        ],
        [
            "Does homeowners insurance cover roof repair or replacement?",
            "Coverage depends on your insurance policy, the cause of damage, exclusions, and the insurer's assessment. Sudden covered storm damage may qualify, while normal wear and tear is generally treated differently. Review your policy and contact your insurance company before assuming coverage.",
        ],
        [
            "Should I repair my roof before selling my home?",
            "Addressing known roof leaks and visible damage before selling can help prevent further deterioration and make the property's condition clearer to potential buyers. Whether repair or replacement makes sense depends on the roof's condition, inspection findings, and your selling plans.",
        ],
        [
            "How often should I have my roof inspected?",
            "The appropriate inspection schedule depends on the roofing material, age, exposure, and previous problems. Homeowners should also arrange an inspection when they suspect storm damage or notice signs of a leak. Follow the roofing manufacturer's maintenance recommendations.",
        ],
    ];

    const articleSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["LocalBusiness", "RoofingContractor"],
                "@id": `${siteUrl}/#business`,
                name: siteConfig.business.name,
                url: `${siteUrl}/`,
                email: siteConfig.email,
                telephone: "+1-973-820-5130",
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
                        telephone: "+1-973-820-5130",
                        contactType: "customer service",
                        availableLanguage: "English",
                    },
                    {
                        "@type": "ContactPoint",
                        telephone: "+1-973-342-4134",
                        contactType: "customer service",
                        availableLanguage: "Spanish",
                    },
                ],
                areaServed: {
                    "@type": "AdministrativeArea",
                    name: "Essex County, New Jersey",
                },
            },
            {
                "@type": "BlogPosting",
                "@id": `${pageUrl}#article`,
                mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": pageUrl,
                },
                headline,
                description:
                    "Compare roof repair vs. roof replacement in New Jersey. Learn about warning signs, costs, and roofing solutions for your Essex County home.",
                image: {
                    "@type": "ImageObject",
                    url: imageUrl,
                },
                url: pageUrl,
                author: {
                    "@type": "Organization",
                    name: siteConfig.business.name,
                    url: `${siteUrl}/`,
                },
                publisher: {
                    "@id": `${siteUrl}/#business`,
                },
                datePublished: "2026-12-10T00:00:00+00:00",
                dateModified: "2026-12-10T00:00:00+00:00",
                inLanguage: "en-US",
                about: [
                    {
                        "@type": "Thing",
                        name: "Roof Repair",
                    },
                    {
                        "@type": "Thing",
                        name: "Roof Replacement",
                    },
                    {
                        "@type": "Thing",
                        name: "Residential Roofing",
                    },
                ],
                keywords: [
                    "roof repair vs roof replacement",
                    "roof repair NJ",
                    "roof replacement NJ",
                    "roofing contractor Essex County NJ",
                    "residential roofing New Jersey",
                ],
                articleSection: [
                    "Roof Repair",
                    "Roof Replacement",
                    "Roofing Costs",
                    "Roof Inspections",
                    "New Jersey Roofing",
                ],
                isPartOf: {
                    "@type": "Blog",
                    name: "Gutama Home Improvement Blog",
                    url: `${siteUrl}/blog`,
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
                        name: "Blog",
                        item: `${siteUrl}/blog`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Roof Repair vs. Roof Replacement",
                        item: pageUrl,
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": `${pageUrl}#faq`,
                mainEntity: faqQuestions.map(([name, text]) => ({
                    "@type": "Question",
                    name,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text,
                    },
                })),
            },
        ],
    };

    return (
        <>
            {children}
            <Script
                id="blogposting-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleSchema),
                }}
            />
        </>
    );
}
