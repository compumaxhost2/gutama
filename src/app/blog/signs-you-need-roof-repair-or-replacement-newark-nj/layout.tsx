import type { Metadata, Viewport } from "next";
import Script from "next/script";

import { siteConfig, siteUrl } from "@/config/site";

const pageUrl =
    `${siteUrl}/blog/signs-you-need-roof-repair-or-replacement-newark-nj/`;
const imageUrl = `${siteUrl}/blog/signs-you-need-roof-repair-or-replacement-newark-nj.webp`;
const title = "7 Signs You Need Roof Repair or Replacement in Newark, NJ";
const description =
    "Discover 7 warning signs you need roof repair or replacement in Newark, NJ. Learn when to repair your roof and when to consider a new one.";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
        "roof repair Newark NJ",
        "roof replacement Newark NJ",
        "signs you need roof repair",
        "roofing contractor Newark NJ",
        "roof leak repair Newark NJ",
        "emergency roof repair Newark NJ",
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
        description,
        url: pageUrl,
        siteName: siteConfig.business.name,
        images: [
            {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: "Professional roof repair and replacement services in Newark, NJ",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [imageUrl],
    },
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const faqQuestions = [
        ["How Do I Know If My Roof Needs Repair or Replacement?", "Look for missing shingles, recurring leaks, curling roofing materials, water stains, sagging sections, and excessive granule loss. Isolated damage may require only roof repair, while widespread deterioration or structural problems may justify replacement."],
        ["How Long Does a Residential Roof Last in Newark, NJ?", "Roof lifespan depends on the roofing material, installation quality, ventilation, maintenance, and weather exposure."],
        ["Is It Better to Repair or Replace an Old Roof?", "Roof repair is generally appropriate when damage is localized and the surrounding roofing system remains in good condition. Replacement may be more economical over time when leaks repeatedly return or roofing materials are deteriorating across large areas."],
        ["How Much Does Roof Repair Cost in Newark, NJ?", "Costs vary depending on the extent of damage, roofing material, accessibility, labor requirements, and whether underlying components need replacement."],
        ["Can a Small Roof Leak Cause Serious Damage?", "Yes. Even a small roof leak can damage insulation, drywall, roof decking, and wooden framing."],
        ["How Often Should I Have My Roof Inspected?", "Periodic inspections are advisable, particularly in spring and fall and after significant storms."],
        ["Does Homeowners Insurance Cover Roof Replacement in Newark, NJ?", "Coverage depends on your policy, the cause of damage, exclusions, and the condition of your roof."],
        ["How Do I Choose a Reliable Roofing Contractor in Newark, NJ?", "Look for appropriate New Jersey registration or licensing, proof of insurance, relevant experience, clear written estimates, transparent warranty terms, references, and reviews."],
    ];

    const articleSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "RoofingContractor",
                "@id": `${siteUrl}/#roofingcontractor`,
                name: siteConfig.business.name,
                url: `${siteUrl}/`,
                telephone: "+1-973-820-5130",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "272-274 Orange Street",
                    addressLocality: "Newark",
                    addressRegion: "NJ",
                    postalCode: "07103",
                    addressCountry: "US",
                },
                areaServed: [
                    { "@type": "City", name: "Newark" },
                    { "@type": "AdministrativeArea", name: "Essex County, New Jersey" },
                ],
                description:
                    "Gutama Home Improvement provides roof repair, roof replacement, flat roofing, slate roofing, and roof removal services in Newark and surrounding Essex County communities in New Jersey.",
                knowsAbout: [
                    "Roof Repair",
                    "Roof Replacement",
                    "Flat Roofing",
                    "Slate Roofing",
                    "Roof Removal",
                    "Emergency Roof Repair",
                ],
            },
            {
                "@type": "BlogPosting",
                "@id": `${pageUrl}#blogposting`,
                headline: "Top 7 Signs You Need Roof Repair or Replacement in Newark, NJ",
                description,
                image: {
                    "@type": "ImageObject",
                    url: imageUrl,
                },
                url: pageUrl,
                mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": pageUrl,
                },
                author: {
                    "@type": "Organization",
                    name: siteConfig.business.name,
                    url: `${siteUrl}/`,
                },
                publisher: {
                    "@type": "Organization",
                    name: siteConfig.business.name,
                    url: `${siteUrl}/`,
                },
                datePublished: "2026-12-18T00:00:00+00:00",
                dateModified: "2026-12-18T00:00:00+00:00",
                inLanguage: "en-US",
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
                        name: "Signs You Need Roof Repair or Replacement",
                        item: pageUrl,
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": `${pageUrl}#faq`,
                mainEntity: faqQuestions.map(([question, answer]) => ({
                    "@type": "Question",
                    name: question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: answer,
                    },
                })),
            },
        ],
    };

    return (
        <>
            {children}
            <Script
                id="signs-roof-repair-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleSchema),
                }}
            />
        </>
    );
}
