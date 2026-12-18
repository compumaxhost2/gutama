import { SidingCtaSection } from "@/components/services/siding/cta-section";
import { SidingFaqSection } from "@/components/services/siding/faq-section";
import { SidingHeroSection } from "@/components/services/siding/hero-section";
import { SidingOverviewSection } from "@/components/services/siding/overview-section";
import { SidingProcessSection } from "@/components/services/siding/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { SidingSignsSection } from "@/components/services/siding/signs-section";
import { SidingServicesSection } from "@/components/services/siding/service-section";
import { SidingPropertyTypesSection } from "@/components/services/siding/residentialandcommercial-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <SidingHeroSection />
      <ServiceGallerySection service="siding" />
      <SidingOverviewSection />
      <SidingSignsSection />
      <SidingServicesSection />
      <SidingProcessSection />
      <SidingPropertyTypesSection />
      <SidingFaqSection />
      <RelatedServicesSection currentServiceSlug="siding" />
      <TownServiceAreasSection serviceName="Siding Installation & Repair" variant="sand" />
      <SidingCtaSection />
    </div>
  );
}
