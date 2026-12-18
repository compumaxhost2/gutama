import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

interface RoofRemovalHeroSectionProps {
  title?: string;
  accent?: string;
}

export function RoofRemovalHeroSection({
  title = "Roof Removal & Tear-Off",
  accent = "Services in Essex County, NJ",
}: RoofRemovalHeroSectionProps = {}) {
  const content = {
        label: "Roof Removal",
        title,
        accent,
        image: "/images/gutama new images/tear off.jpg",
        imageAlt: "Roof removal services",
        description: "Complete tear-off and roof removal with safe disposal, careful site protection, and a clean deck ready for the next installation phase.",
        stats: [
          { value: "26+", label: "Years of Removal Experience" },
          { value: "740+", label: "Tear-Off Projects" },
          { value: "100%", label: "Site Protection Standards" },
          { value: "4.9", label: "Average Client Rating" },
        ],
      };

  return (
    <section className="relative flex min-h-0 items-center overflow-hidden bg-white py-8 sm:min-h-[72vh] sm:items-end sm:bg-transparent sm:py-0 lg:min-h-[75vh]">
      <div className="absolute inset-0 hidden sm:block">
        <div className="relative h-full w-full">
          <Image src={content.image} alt={content.imageAlt} fill priority className="object-cover object-[center_30%] brightness-105" sizes="100vw" quality={85} />
        </div>
        <div className="absolute inset-0 bg-linear-to-r from-background/80 via-background/50 to-background/20" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="absolute top-0 bottom-0 left-[max(24px,calc((100vw-1280px)/2))] z-10 w-px bg-linear-to-b from-transparent via-secondary/40 to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 sm:pt-24 sm:pb-14">
        <nav className="mb-5 hidden items-center gap-2 sm:flex sm:mb-10">
          <span className="flex items-center gap-2">
            <Link href="/" className="text-[11px] tracking-[0.12em] uppercase text-stone-300 transition-colors hover:text-secondary">Home</Link>
            <span className="text-[8px] text-secondary/60">◆</span>
          </span>
          <span className="flex items-center gap-2">
            <Link href="/services" className="text-[11px] tracking-[0.12em] uppercase text-stone-300 transition-colors hover:text-secondary">Services</Link>
            <span className="text-[8px] text-secondary/60">◆</span>
          </span>
          <span className="text-[11px] tracking-[0.12em] uppercase text-secondary">{content.label}</span>
        </nav>

        <div className="mb-4 hidden items-center gap-2 border border-secondary/40 bg-background/30 px-3 py-1.5 sm:mb-7 sm:inline-flex sm:px-4">
          <div className="hidden h-1.5 w-1.5 rounded-full bg-secondary sm:block" />
          <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-secondary">Premium Craftsmanship - {siteConfig.business.regionLabel}</span>
        </div>

        <h1 className="mb-0 text-[24px] font-serif leading-[1.12] tracking-[-0.01em] text-stone-900 sm:mb-3 sm:text-[clamp(36px,5.5vw,72px)] sm:text-white">
          {content.title}
          <span className="block italic text-secondary">{content.accent}</span>
        </h1>

        <div className="mb-7 hidden h-px w-45 origin-left bg-linear-to-r from-secondary to-secondary/20 sm:block" />

        <p className="hidden max-w-lg text-sm leading-relaxed text-stone-300 sm:mb-12 sm:block sm:text-[clamp(15px,1.8vw,19px)]">{content.description}</p>

        <div className="flex flex-wrap gap-3.5">
          <Button asChild className="hidden h-12 px-7 text-sm uppercase tracking-[0.14em] text-white font-semibold sm:inline-flex"><Link href="/contact">Request Free Estimate</Link></Button>
          <Button asChild variant="outline" className="hidden h-12 border-secondary/40 px-6 text-sm text-secondary hover:bg-secondary/10 hover:text-secondary sm:inline-flex"><a href={`tel:${siteConfig.phones.english}`}><Phone size={15} className="mr-2 inline-block" />{siteConfig.phones.english}</a></Button>
        </div>

        <div className="mt-18 hidden flex-wrap gap-x-12 gap-y-8 border-t border-secondary/25 pt-10 sm:flex">
          {content.stats.map((item) => (
            <div key={item.label}>
              <p className="mb-1 font-serif text-4xl leading-none text-secondary">{item.value}</p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-stone-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

