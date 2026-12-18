import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, MapPin, Phone } from "lucide-react";

import { TownFaqSection } from "@/components/locations/town-faq-section";
import { TownRichText } from "@/components/locations/town-rich-text";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import type { TownPageData, TownSectionBlock } from "@/data/town-pages";
import { buildTownSchema } from "@/lib/town-seo";

interface TownRoofingPageProps {
  data: TownPageData;
}

type SurfaceTone = "dark" | "white" | "sand";

const SECTION_TONE_ORDER: readonly SurfaceTone[] = ["dark", "white", "sand", "white"];

const SUBSECTION_LINKS: Readonly<Record<string, { label: string; href: string }[]>> = {
  "Roof Repair and Leak Detection": [{ label: "Explore Roof Repair", href: "/services/roofing" }],
  "Roof Removal and Replacement": [
    { label: "Explore Roof Removal", href: "/services/roof-removal" },
    { label: "Explore Roof Replacement", href: "/services/re-roofing" },
  ],
  "Roof Repair and Roof Replacement": [
    { label: "Explore Roofing", href: "/services/roofing" },
    { label: "Explore Replacement", href: "/services/re-roofing" },
  ],
  "Flat Roofing and Slate Roofing": [
    { label: "Explore Flat Roofing", href: "/services/flat-roof" },
    { label: "Explore Slate Roofing", href: "/services/slate-roof" },
  ],
  "Emergency Roofing": [{ label: "Explore Emergency Repair", href: "/services/emergency-repair" }],
  "Emergency Roof Repair": [{ label: "Explore Emergency Repair", href: "/services/emergency-repair" }],
  "Chimney, Siding, and Exterior Services": [
    { label: "Explore Chimney Repair", href: "/services/chimney" },
    { label: "Explore Siding", href: "/services/siding" },
    { label: "Explore Carpentry & Gutters", href: "/services/gutters" },
  ],
  "Dormers and Home Additions": [
    { label: "Explore Dormers", href: "/services/dormers" },
    { label: "Explore Home Additions", href: "/services/additions" },
  ],
};

const NEWARK_DEDICATED_GUIDES = [
  {
    name: "Re-Roofing in Newark, NJ",
    href: "/re-roofing-newark-nj",
    description: "Explore roof replacement options, permits, and cost guides for Newark homes.",
  },
  {
    name: "Flat Roofing in Newark, NJ",
    href: "/flat-roofing-newark-nj",
    description: "Dedicated EPDM & TPO flat roof installation and repair details for Newark properties.",
  },
  {
    name: "Roof Removal & Tear-Off in Newark, NJ",
    href: "/roof-removal-newark-nj",
    description: "Complete tear-off, decking evaluation, and debris disposal standards in Newark.",
  },
  {
    name: "Emergency Roof Repair in Newark, NJ",
    href: "/emergency-roof-repair-newark-nj",
    description: "Urgent storm leak response, roof tarping, and insurance repair guidance in Newark.",
  },
] as const;

function getSurfaceClasses(tone: SurfaceTone) {
  if (tone === "dark") {
    return {
      section: "bg-black text-white border-t border-white/10",
      eyebrow: "text-secondary",
      heading: "text-white",
      prose: "text-stone-300",
      proseLink:
        "font-medium text-secondary underline decoration-secondary/45 underline-offset-2 transition-colors hover:text-white hover:decoration-white",
      card: "border-white/12 bg-[#0c0c0e] text-white",
      cardHover: "hover:border-secondary/50 hover:bg-[#131317]",
      cardTitle: "text-white group-hover:text-secondary",
      cardBody: "text-stone-300",
      bulletBox: "border-white/10 bg-[#0c0c0e] text-stone-200",
      icon: "text-secondary",
    };
  }
  if (tone === "sand") {
    return {
      section: "bg-[#dfd0c0] text-stone-900 border-t border-stone-300",
      eyebrow: "text-primary",
      heading: "text-stone-900",
      prose: "text-stone-800",
      proseLink:
        "font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary",
      card: "border-stone-300/90 bg-white/95 text-stone-900",
      cardHover: "hover:border-primary/50 hover:bg-white",
      cardTitle: "text-stone-900 group-hover:text-primary",
      cardBody: "text-stone-700",
      bulletBox: "border-stone-300/90 bg-white/95 text-stone-800",
      icon: "text-primary",
    };
  }
  return {
    section: "bg-white text-stone-900 border-t border-stone-200",
    eyebrow: "text-primary",
    heading: "text-stone-900",
    prose: "text-stone-700",
    proseLink:
      "font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary",
    card: "border-stone-200 bg-stone-50 text-stone-900",
    cardHover: "hover:border-primary/50 hover:bg-white",
    cardTitle: "text-stone-900 group-hover:text-primary",
    cardBody: "text-stone-700",
    bulletBox: "border-stone-200 bg-stone-50 text-stone-800",
    icon: "text-primary",
  };
}

function TownContentSection({
  block,
  tone,
  townName,
  townSlug,
  usedUrls,
  showNewarkGuides = false,
}: {
  block: TownSectionBlock;
  tone: SurfaceTone;
  townName: string;
  townSlug: string;
  usedUrls: Set<string>;
  showNewarkGuides?: boolean;
}) {
  const styles = getSurfaceClasses(tone);

  return (
    <section className={`py-16 px-6 ${styles.section}`}>
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p
            className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${styles.eyebrow}`}
          >
            {townName}, NJ
          </p>
          <h2
            className={`font-serif text-3xl font-bold leading-tight md:text-4xl ${styles.heading}`}
          >
            {block.heading}
          </h2>
          <div className="gold-divider mt-4 mx-auto" />
        </div>

        {block.introParagraphs && block.introParagraphs.length > 0 ? (
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-base leading-relaxed">
            {block.introParagraphs.map((para) => (
              <p key={para} className={styles.prose}>
                <TownRichText
                  text={para}
                  townSlug={townSlug}
                  usedUrls={usedUrls}
                  linkClassName={styles.proseLink}
                />
              </p>
            ))}
          </div>
        ) : null}

        {block.servicesGrid && block.servicesGrid.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {block.servicesGrid.map((svc) => (
              <Link
                key={svc.name}
                href={svc.href}
                className={`group flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 ${styles.card} ${styles.cardHover}`}
              >
                <div>
                  <h3
                    className={`font-serif text-xl font-bold transition-colors ${styles.cardTitle}`}
                  >
                    {svc.name}
                  </h3>
                  {svc.description ? (
                    <p className={`mt-2.5 text-sm leading-relaxed ${styles.cardBody}`}>
                      {svc.description}
                    </p>
                  ) : null}
                </div>
                <span
                  className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${styles.eyebrow}`}
                >
                  Explore Service
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        ) : null}

        {showNewarkGuides ? (
          <div className="mt-12 border-t border-white/15 pt-10">
            <h3 className="text-center font-serif text-2xl font-bold text-white">
              Dedicated Newark Roofing Service Guides
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {NEWARK_DEDICATED_GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex flex-col justify-between rounded-xl border border-secondary/35 bg-[#121216] p-5 transition-all duration-200 hover:border-secondary hover:bg-[#18181d]"
                >
                  <div>
                    <h4 className="font-serif text-lg font-bold text-secondary transition-colors group-hover:text-white">
                      {guide.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-stone-300">
                      {guide.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    View Newark Guide
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {block.subsections && block.subsections.length > 0 ? (
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {block.subsections.map((sub) => {
              const subLinks = SUBSECTION_LINKS[sub.title] ?? [];
              return (
                <div
                  key={sub.title}
                  className={`flex flex-col justify-between rounded-2xl border p-7 shadow-sm ${styles.card}`}
                >
                  <div>
                    <div className="mb-4 h-px w-10 bg-secondary" />
                    <h3 className="font-serif text-2xl font-bold">{sub.title}</h3>
                    <p className={`mt-3 text-sm leading-relaxed ${styles.cardBody}`}>
                      <TownRichText
                        text={sub.description}
                        townSlug={townSlug}
                        usedUrls={usedUrls}
                        linkClassName={styles.proseLink}
                      />
                    </p>
                  </div>
                  {subLinks.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-current/10">
                      {subLinks.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] ${styles.eyebrow} hover:underline`}
                        >
                          {lnk.label}
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}

        {block.bullets && block.bullets.length > 0 ? (
          <ul className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2">
            {block.bullets.map((bullet) => (
              <li
                key={bullet}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${styles.bulletBox}`}
              >
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${styles.icon}`} />
                <span>
                  <TownRichText
                    text={bullet}
                    townSlug={townSlug}
                    usedUrls={usedUrls}
                    linkClassName={styles.proseLink}
                  />
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {block.closingParagraphs && block.closingParagraphs.length > 0 ? (
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-base leading-relaxed">
            {block.closingParagraphs.map((para) => (
              <p key={para} className={styles.prose}>
                <TownRichText
                  text={para}
                  townSlug={townSlug}
                  usedUrls={usedUrls}
                  linkClassName={styles.proseLink}
                />
              </p>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export function TownRoofingPage({ data }: TownRoofingPageProps) {
  const schemaJson = JSON.stringify(buildTownSchema(data)).replace(/</g, "\\u003c");
  const whyStyles = getSurfaceClasses("dark");
  const usedUrls = new Set<string>();

  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJson }}
      />

      {/* HERO SECTION */}
      <section className="relative flex min-h-0 items-center overflow-hidden bg-white py-8 text-stone-900 sm:min-h-[70vh] sm:items-end sm:bg-black sm:py-0 sm:text-white">
        <div className="absolute inset-0 hidden sm:block">
          <Image
            src="/images/gutama new images/roofing.jpg"
            alt={`Roofing contractor services in ${data.townName}, NJ`}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center brightness-90"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/70 to-background/35" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 sm:pt-28 sm:pb-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 hidden flex-wrap items-center gap-2 sm:flex sm:mb-8"
          >
            <Link
              href="/"
              className="text-[11px] tracking-[0.12em] uppercase text-stone-300 transition-colors hover:text-secondary"
            >
              Home
            </Link>
            <span className="text-[8px] text-secondary/60">◆</span>
            <Link
              href="/services"
              className="text-[11px] tracking-[0.12em] uppercase text-stone-300 transition-colors hover:text-secondary"
            >
              Services
            </Link>
            <span className="text-[8px] text-secondary/60">◆</span>
            <span className="text-[11px] tracking-[0.12em] uppercase text-secondary">
              {data.townName}, {data.state}
            </span>
          </nav>

          <div className="mb-6 hidden items-center gap-2 border border-secondary/40 bg-background/40 px-4 py-1.5 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-secondary" />
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-secondary">
              Serving {data.townName}, {data.state} • {siteConfig.business.regionLabel}
            </span>
          </div>

          <h1 className="mb-0 max-w-4xl text-[24px] font-serif leading-[1.12] tracking-[-0.01em] text-stone-900 sm:mb-4 sm:text-[clamp(30px,4.6vw,58px)] sm:text-white">
            {data.h1}
          </h1>

          <div className="mb-6 hidden h-px w-44 bg-linear-to-r from-secondary to-secondary/20 sm:block" />

          <p className="hidden max-w-2xl text-sm leading-relaxed text-stone-200 sm:block sm:mb-10 sm:text-[clamp(15px,1.7vw,18px)]">
            {data.heroDescription}
          </p>

          <div className="hidden flex-wrap gap-3.5 sm:flex">
            <Button
              asChild
              className="h-12 px-7 text-sm uppercase tracking-[0.14em] text-white font-semibold"
            >
              <Link href="/contact">Get Free Estimate</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 border-secondary/50 bg-black/40 px-6 text-sm text-secondary hover:bg-secondary/15 hover:text-secondary"
            >
              <a href={`tel:${siteConfig.phones.english}`}>
                <Phone size={15} className="mr-2 inline-block" />
                {siteConfig.phones.english}
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 border-white/25 bg-black/40 px-6 text-sm text-stone-200 hover:bg-white/10 hover:text-white"
            >
              <a href={`tel:${siteConfig.phones.spanish}`}>
                <Phone size={15} className="mr-2 inline-block" />
                Español: {siteConfig.phones.spanish}
              </a>
            </Button>
          </div>

          <div className="mt-14 hidden flex-wrap gap-x-12 gap-y-6 border-t border-secondary/25 pt-8 sm:flex">
            <div>
              <p className="mb-1 font-serif text-3xl leading-none text-secondary">Free</p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-stone-300">
                Roof Inspections
              </p>
            </div>
            <div>
              <p className="mb-1 font-serif text-3xl leading-none text-secondary">
                {new Date().getFullYear() - siteConfig.business.foundedYear}+
              </p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-stone-300">
                Years Serving Essex County
              </p>
            </div>
            <div>
              <p className="mb-1 font-serif text-3xl leading-none text-secondary">12</p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-stone-300">
                Exterior Services
              </p>
            </div>
            <div>
              <p className="mb-1 font-serif text-3xl leading-none text-secondary">
                EN / ES
              </p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-stone-300">
                Bilingual Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCAL OVERVIEW */}
      {data.introParagraphs.length > 0 ? (
        <section className="bg-stone-100 text-stone-900 py-16 px-6 border-t border-stone-200">
          <Container>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-center">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  Local Roofing Overview — {data.townName}, {data.state}
                </p>
                <h2 className="font-serif text-3xl font-bold leading-tight text-stone-900 md:text-4xl">
                  Trusted Roofing &amp; Exterior Care in {data.townName}
                </h2>
                <div className="gold-divider" />
                {data.introParagraphs.map((para) => (
                  <p
                    key={para}
                    className="text-base leading-relaxed text-stone-700"
                  >
                    <TownRichText
                      text={para}
                      townSlug={data.slug}
                      usedUrls={usedUrls}
                    />
                  </p>
                ))}
              </div>

              <aside className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Direct Local Contact
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-stone-900">
                  {siteConfig.business.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Serving {data.townName} and all of {siteConfig.business.regionLabel}{" "}
                  from our Newark headquarters.
                </p>
                <dl className="mt-5 space-y-3 border-t border-stone-100 pt-5 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Address
                    </dt>
                    <dd className="mt-0.5 font-medium text-stone-900">
                      {siteConfig.address.streetAddress},{" "}
                      {siteConfig.address.locality}, {siteConfig.address.region}{" "}
                      {siteConfig.address.postalCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      English Estimate Line
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${siteConfig.phones.english}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        {siteConfig.phones.english}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Spanish Line (Español)
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${siteConfig.phones.spanish}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        {siteConfig.phones.spanish}
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </Container>
        </section>
      ) : null}

      {/* TOWN-SPECIFIC SERVICES & SECTIONS */}
      {data.contentSections.map((block, index) => (
        <TownContentSection
          key={block.heading}
          block={block}
          tone={SECTION_TONE_ORDER[index % SECTION_TONE_ORDER.length]}
          townName={data.townName}
          townSlug={data.slug}
          usedUrls={usedUrls}
          showNewarkGuides={data.slug === "newark" && index === 0}
        />
      ))}

      {/* WHY CHOOSE SECTION */}
      <section className={`py-16 px-6 ${whyStyles.section}`}>
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p
              className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${whyStyles.eyebrow}`}
            >
              Why Choose Us
            </p>
            <h2
              className={`font-serif text-3xl font-bold leading-tight md:text-4xl ${whyStyles.heading}`}
            >
              {data.whyChooseHeading}
            </h2>
            <div className="gold-divider mt-4 mx-auto" />
          </div>

          {data.whyChooseParagraphs.length > 0 ? (
            <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-relaxed">
              {data.whyChooseParagraphs.map((para) => (
                <p key={para} className={whyStyles.prose}>
                  <TownRichText
                    text={para}
                    townSlug={data.slug}
                    usedUrls={usedUrls}
                    linkClassName={whyStyles.proseLink}
                  />
                </p>
              ))}
            </div>
          ) : null}

          {data.whyChooseBullets.length > 0 ? (
            <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2">
              {data.whyChooseBullets.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 rounded-xl border px-5 py-4 text-sm leading-relaxed ${whyStyles.bulletBox}`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${whyStyles.icon}`}
                  />
                  <span>
                    <TownRichText
                      text={item}
                      townSlug={data.slug}
                      usedUrls={usedUrls}
                      linkClassName={whyStyles.proseLink}
                    />
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <TownFaqSection
        heading={data.faqHeading}
        townName={data.townName}
        faqs={data.faqs}
      />

      {/* OTHER ESSEX COUNTY TOWNS */}
      <TownServiceAreasSection currentTownSlug={data.slug} variant="sand" />

      {/* FINAL ESTIMATE CTA */}
      <section className="relative overflow-hidden py-24 px-6 border-t border-primary/20 bg-gradient-to-b from-white via-[#faeded] to-[#f4d7d7] text-stone-900">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Free Estimate in {data.townName}, {data.state}
          </p>

          <h2 className="mb-5 font-serif text-[clamp(30px,4.5vw,52px)] leading-tight font-bold text-black">
            {data.ctaHeading}
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed font-medium text-stone-800">
            {data.ctaDescription}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              className="h-12 px-8 text-sm uppercase tracking-[0.14em] bg-primary text-white hover:bg-primary/90 shadow-lg"
            >
              <Link href="/contact">
                <Calendar size={15} className="mr-2 inline-block" />
                Request Free Estimate
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 border-primary/50 bg-white/85 px-6 text-sm text-primary hover:bg-primary/10 shadow-sm"
            >
              <a href={`tel:${siteConfig.phones.english}`}>
                <Phone size={14} className="mr-2 inline-block" />
                Call {siteConfig.phones.english}
              </a>
            </Button>
          </div>

          <p className="mt-7 text-xs tracking-wide font-medium text-stone-700">
            Free Estimates • Licensed &amp; Insured • English &amp; Español (
            {siteConfig.phones.spanish})
          </p>
        </div>
      </section>
    </div>
  );
}
