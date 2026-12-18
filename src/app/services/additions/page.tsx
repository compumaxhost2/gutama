import { AdditionsCtaSection } from "@/components/services/additions/cta-section";
import { AdditionsFaqSection } from "@/components/services/additions/faq-section";
import { AdditionsHeroSection } from "@/components/services/additions/hero-section";
import { AdditionsOverviewSection } from "@/components/services/additions/overview-section";
import { AdditionsProcessSection } from "@/components/services/additions/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { AdditionsServicesSection } from "@/components/services/additions/services-section";
import { AdditionsSignsSection } from "@/components/services/additions/signs-section";
import { AdditionsPropertyTypesSection } from "@/components/services/additions/residential-services-section";
import { AdditionsDecisionGuideSection } from "@/components/services/additions/comparision-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <AdditionsHeroSection />
      <ServiceGallerySection service="additions" />
      <AdditionsOverviewSection />
      <AdditionsServicesSection />
      <AdditionsSignsSection />
      <AdditionsProcessSection />
      <AdditionsPropertyTypesSection />
      <AdditionsDecisionGuideSection />
      <AdditionsFaqSection />
      <TownServiceAreasSection serviceName="Home Additions" variant="sand" />
      <RelatedServicesSection currentServiceSlug="additions" />
      <AdditionsCtaSection />
    </div>
  );
}
