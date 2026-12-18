import { DormersCtaSection } from "@/components/services/dormers/cta-section";
import { DormersFaqSection } from "@/components/services/dormers/faq-section";
import { DormersHeroSection } from "@/components/services/dormers/hero-section";
import { DormersOverviewSection } from "@/components/services/dormers/overview-section";
import { DormersProcessSection } from "@/components/services/dormers/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { DormersTypesSection } from "@/components/services/dormers/types-section";
import { DormersSignsSection } from "@/components/services/dormers/signs-section";
import { DormersPropertyTypesSection } from "@/components/services/dormers/residential-section";
import { DormersComparisonSection } from "@/components/services/dormers/dormerVsroof-comparision-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <DormersHeroSection />
      <ServiceGallerySection service="dormers" />
      <DormersOverviewSection />
      <DormersTypesSection />
      <DormersSignsSection />
      <DormersProcessSection />
      <DormersPropertyTypesSection />
      <DormersComparisonSection />
      <DormersFaqSection />
      <RelatedServicesSection currentServiceSlug="dormers" />
      <TownServiceAreasSection serviceName="Dormer Construction" variant="sand" />
      <DormersCtaSection />
    </div>
  );
}
