import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { siteConfig, siteUrl } from "@/config/site";

const pagePath = "/blog/local-roofing-contractor-vs-national-chain-nj";
const pageUrl = `${siteUrl}${pagePath}`;
const imageUrl = `${siteUrl}/blog/local-roofing-contractor-vs-national-chain-nj.webp`;
const title = "Local Roofing Contractor in New Jersey | Gutama Roofing";
const headline =
    "Why Choose a Local Roofing Contractor in New Jersey Instead of a National Roofing Chain?";
const description =
    "Discover why hiring a local roofing contractor in New Jersey offers personalized service, local expertise, accountability, and reliable roofing solutions.";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
        "local roofing contractor New Jersey",
        "local roofing company NJ",
        "roofing contractor Essex County NJ",
        "local vs national roofing companies",
        "roof replacement NJ",
        "roof repair NJ",
        siteConfig.business.name,
    ],
    authors: [{ name: siteConfig.business.name }],
    creator: siteConfig.business.name,
    publisher: siteConfig.business.name,
    robots: { index: true, follow: true },
    alternates: { canonical: pageUrl },
    referrer: "strict-origin-when-cross-origin",
    openGraph: {
        type: "article",
        title: "Local Roofing Contractor vs. National Chain in New Jersey | Gutama Roofing",
        description:
            "Learn why New Jersey homeowners choose local roofing contractors for personalized service, local expertise, and roofing solutions.",
        url: pageUrl,
        siteName: siteConfig.business.name,
        images: [
            {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: "Local roofing contractor providing professional roofing services in New Jersey",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Local Roofing Contractor vs. National Chain in NJ",
        description:
            "Discover the benefits of hiring a local New Jersey roofing contractor instead of a national roofing chain.",
        images: [imageUrl],
    },
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const articleSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BlogPosting",
                "@id": `${pageUrl}#blogposting`,
                mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": pageUrl,
                },
                headline,
                description,
                image: {
                    "@type": "ImageObject",
                    url: imageUrl,
                },
                author: {
                    "@type": "Organization",
                    "@id": `${siteUrl}/#organization`,
                    name: siteConfig.business.name,
                    url: `${siteUrl}/`,
                },
                publisher: {
                    "@type": "Organization",
                    "@id": `${siteUrl}/#organization`,
                    name: siteConfig.business.name,
                    url: `${siteUrl}/`,
                },
                datePublished: "2026-11-30T00:00:00+00:00",
                dateModified: "2026-11-30T00:00:00+00:00",
                url: pageUrl,
                inLanguage: "en-US",
                keywords: [
                    "local roofing contractor in New Jersey",
                    "local roofing company NJ",
                    "roofing contractor Essex County NJ",
                    "local vs national roofing companies",
                    "roof replacement NJ",
                    "roof repair NJ",
                ],
                about: [
                    { "@type": "Thing", name: "Local Roofing Contractors" },
                    { "@type": "Thing", name: "Roof Replacement" },
                    { "@type": "Thing", name: "Residential Roofing" },
                    { "@type": "Place", name: "New Jersey, USA" },
                ],
                isPartOf: {
                    "@type": "Blog",
                    name: "Gutama Roofing Blog",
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
                        name: "Local Roofing Contractor vs. National Chain",
                        item: pageUrl,
                    },
                ],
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
