import { GuttersCtaSection } from "@/components/services/gutters/cta-section";
import { GuttersFaqSection } from "@/components/services/gutters/faq-section";
import { GuttersHeroSection } from "@/components/services/gutters/hero-section";
import { GuttersOverviewSection } from "@/components/services/gutters/overview-section";
import { GuttersProcessSection } from "@/components/services/gutters/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { GuttersWarningSignsSection } from "@/components/services/gutters/signs-section";
import { GuttersServicesSection } from "@/components/services/gutters/services-section";
import { GuttersPropertyTypesSection } from "@/components/services/gutters/residentialandcommercial-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <GuttersHeroSection />
      <ServiceGallerySection service="gutters" />
      <GuttersOverviewSection />
      <GuttersWarningSignsSection />
      <GuttersServicesSection />
      <GuttersProcessSection />
      <GuttersPropertyTypesSection />
      <GuttersFaqSection />
      <RelatedServicesSection currentServiceSlug="gutters" />
      <TownServiceAreasSection serviceName="Gutter Installation" variant="sand" />
      <GuttersCtaSection />
    </div>
  );
}
