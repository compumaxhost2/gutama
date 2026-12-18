import { SlateRoofCtaSection } from "@/components/services/slate-roof/cta-section";
import { SlateRoofFaqSection } from "@/components/services/slate-roof/faq-section";
import { SlateRoofHeroSection } from "@/components/services/slate-roof/hero-section";
import { SlateRoofOverviewSection } from "@/components/services/slate-roof/overview-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { SlateRoofSignsSection } from "@/components/services/flat-roof/signs-section";
import { SlateRoofServicesSection } from "@/components/services/slate-roof/services-section";
import { SlateRoofRepairVsReplacementSection } from "@/components/services/slate-roof/comparision-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <SlateRoofHeroSection />
      <ServiceGallerySection service="slate-roof" />
      <SlateRoofOverviewSection />
      <SlateRoofSignsSection />
      <SlateRoofServicesSection />
      <SlateRoofRepairVsReplacementSection />
      <SlateRoofFaqSection />
      <RelatedServicesSection currentServiceSlug="slate-roof" />
      <TownServiceAreasSection serviceName="Slate Roofing" variant="sand" />
      <SlateRoofCtaSection />
    </div>
  );
}
