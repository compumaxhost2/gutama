import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { Container } from "@/components/ui/container";
import { TOWN_PAGES } from "@/data/town-pages";

interface TownServiceAreasSectionProps {
  serviceName?: string;
  currentTownSlug?: string;
  variant?: "sand" | "stone" | "dark";
}

export function TownServiceAreasSection({
  serviceName,
  currentTownSlug,
  variant = "sand",
}: TownServiceAreasSectionProps) {
  const sectionClass =
    variant === "dark"
      ? "bg-black text-white border-t border-white/10"
      : variant === "stone"
        ? "bg-stone-100 text-stone-900 border-t border-stone-200"
        : "bg-[#dfd0c0] text-stone-900 border-t border-stone-300";

  const eyebrowClass = variant === "dark" ? "text-secondary" : "text-primary";
  const headingClass = variant === "dark" ? "text-white" : "text-stone-900";
  const descClass = variant === "dark" ? "text-stone-300" : "text-stone-700";

  const title = serviceName
    ? `${serviceName} Across Essex County, NJ`
    : "Roofing & Exterior Services Across Essex County, NJ";

  const subtitle = currentTownSlug
    ? "Explore dedicated roofing contractor guides for neighboring municipalities across Essex County, New Jersey."
    : "Select your town to view local roofing repair, roof replacement, and exterior improvement information tailored to your municipality.";

  return (
    <section
      className={`py-14 px-6 ${sectionClass}`}
      aria-label="Essex County towns we serve"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p
            className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowClass}`}
          >
            Essex County Service Areas
          </p>
          <h2
            className={`font-serif text-3xl font-bold leading-tight md:text-4xl ${headingClass}`}
          >
            {title}
          </h2>
          <div className="gold-divider mt-4 mx-auto" />
          <p className={`mt-4 text-sm leading-relaxed md:text-base ${descClass}`}>
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {TOWN_PAGES.map((town) => {
            const isCurrent = town.slug === currentTownSlug;
            const cardClass =
              variant === "dark"
                ? isCurrent
                  ? "border-secondary bg-secondary/15 text-white"
                  : "border-white/15 bg-[#0c0c0e] text-stone-200 hover:border-secondary/60 hover:bg-[#141418]"
                : isCurrent
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-stone-300/90 bg-white/95 text-stone-900 hover:border-primary/50 hover:bg-white hover:text-primary";

            return (
              <Link
                key={town.slug}
                href={town.route}
                aria-current={isCurrent ? "page" : undefined}
                className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium shadow-xs transition-all duration-200 hover:shadow-sm ${cardClass}`}
              >
                <span className="flex items-center gap-2.5">
                  <MapPin
                    className={`h-4 w-4 shrink-0 ${
                      variant === "dark" ? "text-secondary" : "text-primary"
                    }`}
                  />
                  <span>
                    {town.townName}, {town.state}
                  </span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
