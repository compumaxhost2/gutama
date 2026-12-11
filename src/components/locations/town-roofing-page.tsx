import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, MapPin, Phone } from "lucide-react";

import { TownFaqSection } from "@/components/locations/town-faq-section";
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

function getSurfaceClasses(tone: SurfaceTone) {
  if (tone === "dark") {
    return {
      section: "bg-black text-white border-t border-white/10",
      eyebrow: "text-secondary",
      heading: "text-white",
      prose: "text-stone-300",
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
}: {
  block: TownSectionBlock;
  tone: SurfaceTone;
  townName: string;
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
                {para}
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

        {block.subsections && block.subsections.length > 0 ? (
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {block.subsections.map((sub) => (
              <div
                key={sub.title}
                className={`rounded-2xl border p-7 shadow-sm ${styles.card}`}
              >
                <div className="mb-4 h-px w-10 bg-secondary" />
                <h3 className="font-serif text-2xl font-bold">{sub.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${styles.cardBody}`}>
                  {sub.description}
                </p>
              </div>
            ))}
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
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {block.closingParagraphs && block.closingParagraphs.length > 0 ? (
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-base leading-relaxed">
            {block.closingParagraphs.map((para) => (
              <p key={para} className={styles.prose}>
                {para}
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

  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJson }}
      />

      {/* HERO SECTION */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-black text-white">
        <div className="absolute inset-0">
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

        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pt-28 pb-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2"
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

          <div className="mb-6 inline-flex items-center gap-2 border border-secondary/40 bg-background/40 px-4 py-1.5">
            <MapPin className="h-3.5 w-3.5 text-secondary" />
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-secondary">
              Serving {data.townName}, {data.state} • {siteConfig.business.regionLabel}
            </span>
          </div>

          <h1 className="mb-4 max-w-4xl font-serif text-[clamp(30px,4.6vw,58px)] leading-[1.08] tracking-[-0.01em] text-white">
            {data.h1}
          </h1>

          <div className="mb-6 h-px w-44 bg-linear-to-r from-secondary to-secondary/20" />

          <p className="mb-10 max-w-2xl text-[clamp(15px,1.7vw,18px)] leading-relaxed text-stone-200">
            {data.heroDescription}
          </p>

          <div className="flex flex-wrap gap-3.5">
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

          <div className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-secondary/25 pt-8">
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
                    {para}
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
                  {para}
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
                  <span>{item}</span>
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
