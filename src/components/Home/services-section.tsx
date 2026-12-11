import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Diamond,
  Droplets,
  Flame,
  Hammer,
  Home,
  Layers,
  PanelTop,
  Square,
  Triangle,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

type ServiceCardItem = {
  title: string;
  description: string;
  href: string;
  ariaLabel: string;
  image: string;
  alt: string;
  icon: LucideIcon;
};

const FEATURED_SERVICES: readonly ServiceCardItem[] = [
  {
    title: "Roofing & Replacement",
    description:
      "Shingle, flat, and slate roof repairs, full tear-offs, and complete roof replacements built for New Jersey weather.",
    href: "/services/roofing",
    ariaLabel: "Roofing and roof replacement services in Essex County NJ",
    image: "/images/gutama new images/roofing.jpg",
    alt: "Residential roofing and roof replacement service",
    icon: Home,
  },
  {
    title: "Siding Installation",
    description:
      "Durable vinyl and fiber cement siding that upgrades curb appeal, insulation, and exterior weather protection.",
    href: "/services/siding",
    ariaLabel: "Siding installation and repair services",
    image: "/images/gutama new images/siding.jpg",
    alt: "Exterior siding installation on a New Jersey home",
    icon: PanelTop,
  },
  {
    title: "Chimney & Gutters",
    description:
      "Chimney flashing, masonry repointing, leak sealing, and seamless gutter systems that protect your roofline.",
    href: "/services/chimney",
    ariaLabel: "Chimney repair and seamless gutter installation",
    image: "/images/gutama new images/chimney.jpg",
    alt: "Chimney repair and exterior flashing service",
    icon: Flame,
  },
  {
    title: "Exterior Carpentry",
    description:
      "Precision fascia, soffit, trim, and structural wood repairs crafted to keep your home solid and weather-tight.",
    href: "/services/carpentry",
    ariaLabel: "Exterior carpentry services",
    image: "/images/gutama new images/exterior.jpg",
    alt: "Exterior carpentry and trim repair",
    icon: Hammer,
  },
  {
    title: "Dormers & Additions",
    description:
      "Custom attic dormers and home additions that expand your living space with seamless structural roof tie-ins.",
    href: "/services/dormers",
    ariaLabel: "Dormers and home additions",
    image: "/images/gutama new images/dormer.jpg",
    alt: "Custom dormer installation on residential roof",
    icon: Triangle,
  },
  {
    title: "Emergency Roof Repair",
    description:
      "Fast-response leak stops, storm damage tarping, and urgent roof repairs when your home cannot wait.",
    href: "/services/emergency-repair",
    ariaLabel: "Emergency roof repair service",
    image: "/images/gutama new images/Emergency_roofing.jpg",
    alt: "Emergency roof leak and storm damage repair",
    icon: AlertTriangle,
  },
];

const ALL_SERVICES: readonly ServiceCardItem[] = [
  {
    title: "Roofing",
    description:
      "Complete residential and commercial roof installations, leak diagnostics, and inspections.",
    href: "/services/roofing",
    ariaLabel: "Roofing services in Essex County NJ",
    image: "/images/gutama new images/roofing.jpg",
    alt: "Roof repair service in Essex County NJ",
    icon: Home,
  },
  {
    title: "Roof Removal",
    description:
      "Clean, safe roof tear-offs with thorough deck inspection and full debris cleanup.",
    href: "/services/roof-removal",
    ariaLabel: "Roof removal and tear off services",
    image: "/images/gutama new images/tear off.jpg",
    alt: "Roof removal and tear-off preparation",
    icon: Layers,
  },
  {
    title: "Re-Roofing",
    description:
      "Full roof replacement and overlay systems designed for long-term protection and home value.",
    href: "/services/re-roofing",
    ariaLabel: "Re-roofing and roof replacement services",
    image: "/images/gutama new images/roof replacement.jpg",
    alt: "Full residential roof replacement project",
    icon: Layers,
  },
  {
    title: "Flat Roof",
    description:
      "TPO, EPDM, and modified bitumen flat roofing engineered for drainage and weather resistance.",
    href: "/services/flat-roof",
    ariaLabel: "Flat roof installation and repair",
    image: "/images/service-flat-roof.webp",
    alt: "Commercial and residential flat roofing system",
    icon: Square,
  },
  {
    title: "Slate Roof",
    description:
      "Specialized natural slate installation, broken tile replacement, and historic roof restoration.",
    href: "/services/slate-roof",
    ariaLabel: "Slate roof restoration and installation",
    image: "/images/gutama new images/slate roofing.jpg",
    alt: "Historic slate roofing installation",
    icon: Diamond,
  },
  {
    title: "Chimney",
    description:
      "Chimney flashing repair, crown sealing, repointing, and masonry waterproofing.",
    href: "/services/chimney",
    ariaLabel: "Chimney repair and waterproofing",
    image: "/images/gutama new images/chimney.jpg",
    alt: "Chimney repair and flashing seal",
    icon: Flame,
  },
  {
    title: "Siding",
    description:
      "Vinyl and fiber cement siding installation and storm damage replacement.",
    href: "/services/siding",
    ariaLabel: "Siding installation and repair",
    image: "/images/gutama new images/siding.jpg",
    alt: "Residential siding installation",
    icon: PanelTop,
  },
  {
    title: "Carpentry",
    description:
      "Exterior fascia, soffit, roof framing, and structural trim carpentry repairs.",
    href: "/services/carpentry",
    ariaLabel: "Exterior carpentry services",
    image: "/images/gutama new images/exterior.jpg",
    alt: "Exterior carpentry woodwork",
    icon: Hammer,
  },
  {
    title: "Dormers",
    description:
      "Custom gable and shed dormers built to add natural light and usable attic space.",
    href: "/services/dormers",
    ariaLabel: "Dormer installation services",
    image: "/images/gutama new images/dormer.jpg",
    alt: "Custom roof dormer framing",
    icon: Triangle,
  },
  {
    title: "Home Additions",
    description:
      "Second-story and room additions seamlessly integrated with your existing roofline.",
    href: "/services/additions",
    ariaLabel: "Home addition contractors",
    image: "/images/gutama new images/home additions.jpg",
    alt: "Residential home addition construction",
    icon: Building2,
  },
  {
    title: "Gutters",
    description:
      "Seamless aluminum gutter installation, downspouts, and clog-resistant gutter guards.",
    href: "/services/gutters",
    ariaLabel: "Seamless gutter installation",
    image: "/images/gutama new images/gutter.jpg",
    alt: "Seamless gutter system installation",
    icon: Droplets,
  },
  {
    title: "Emergency Repair",
    description:
      "Rapid emergency tarping and leak repairs for sudden storm and wind damage.",
    href: "/services/emergency-repair",
    ariaLabel: "Emergency roof repair service",
    image: "/images/gutama new images/Emergency_roofing.jpg",
    alt: "Emergency roof leak repair",
    icon: AlertTriangle,
  },
];

type ServicesSectionProps = {
  id?: string;
  showHeading?: boolean;
  eyebrow?: string;
  variant?: "featured" | "all";
  ctaLabel?: string;
  descriptionClampClassName?: string;
  cardClassName?: string;
};

export function ServicesSection({
  id = "services",
  showHeading = true,
  eyebrow = "What We Do",
  variant = "featured",
  ctaLabel = "Learn More",
  descriptionClampClassName = "line-clamp-2",
  cardClassName = "",
}: ServicesSectionProps = {}) {
  const items = variant === "all" ? ALL_SERVICES : FEATURED_SERVICES;
  const gridCols =
    variant === "all"
      ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-3";
  const imageSizes =
    variant === "all"
      ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

  return (
    <Section id={id} className="bg-stone-100 text-stone-900 border-t border-stone-200">
      <Container>
        {showHeading ? (
          <Reveal>
            <div className="text-center">
              {eyebrow ? (
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  {eyebrow}
                </p>
              ) : null}
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-stone-900 md:text-4xl lg:text-5xl">
                Roofing &amp; Exterior Services in Essex County, NJ
              </h2>
              <div className="gold-divider mt-5 mx-auto" />
              <p className="mt-4 max-w-2xl text-stone-600 md:text-lg mx-auto">
                Explore our 6 core exterior specialties for residential and commercial properties.
              </p>
            </div>
          </Reveal>
        ) : null}

        <StaggerGroup
          className={`${showHeading ? "mt-12" : ""} grid grid-cols-1 gap-6 ${gridCols}`.trim()}
          delay={0.08}
        >
          {items.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.href}>
                <Link
                  href={service.href}
                  className={`group block ${cardClassName ? "h-full" : ""}`.trim()}
                  aria-label={service.ariaLabel}
                >
                  <article
                    className={`h-full overflow-hidden rounded-xl border border-stone-200/90 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-secondary/60 hover:shadow-xl ${cardClassName}`.trim()}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        quality={75}
                        sizes={imageSizes}
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/90">
                        <Icon className="h-5 w-5 text-amber" />
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-serif text-lg font-semibold text-stone-900">
                        {service.title}
                      </h3>

                      <p
                        className={`mt-2 text-sm leading-relaxed text-stone-600 ${descriptionClampClassName}`.trim()}
                      >
                        {service.description}
                      </p>

                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-all group-hover:gap-2">
                        {ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </article>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {variant === "featured" ? (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-900 shadow-sm transition-all hover:border-primary hover:text-primary"
            >
              View All 12 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
