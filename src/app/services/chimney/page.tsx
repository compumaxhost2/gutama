import { ChimneyCtaSection } from "@/components/services/chimney/cta-section";
import { ChimneyFaqSection } from "@/components/services/chimney/faq-section";
import { ChimneyHeroSection } from "@/components/services/chimney/hero-section";
import { ChimneyOverviewSection } from "@/components/services/chimney/overview-section";
import { ChimneyProcessSection } from "@/components/services/chimney/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { ChimneyWarningSignsSection } from "@/components/services/chimney/signsforreplacement-section";
import { ChimneyServicesSection } from "@/components/services/chimney/services-section";
import { ChimneyPropertyServicesSection } from "@/components/services/chimney/residentialandcommercial-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <ChimneyHeroSection />
      <ChimneyOverviewSection />
      <ChimneyWarningSignsSection />
      <ChimneyServicesSection />
      <ChimneyProcessSection />
      <ChimneyPropertyServicesSection />
      <ServiceGallerySection service="chimney" />
      <ChimneyFaqSection />
      <RelatedServicesSection currentServiceSlug="chimney" />
      <TownServiceAreasSection serviceName="Chimney Repair" variant="sand" />
      <ChimneyCtaSection />
    </div>
  );
}
