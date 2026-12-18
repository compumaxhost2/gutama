import { CarpentryCtaSection } from "@/components/services/carpentry/cta-section";
import { CarpentryFaqSection } from "@/components/services/carpentry/faq-section";
import { CarpentryHeroSection } from "@/components/services/carpentry/hero-section";
import { CarpentryOverviewSection } from "@/components/services/carpentry/overview-section";
import { CarpentryProcessSection } from "@/components/services/carpentry/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { CarpentryServiceTypesSection } from "@/components/services/carpentry/services-section";
import { CarpentrySignsSection } from "@/components/services/carpentry/signs-section";
import { CarpentryPropertyTypesSection } from "@/components/services/carpentry/residentialandcommercial-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <CarpentryHeroSection />
      <ServiceGallerySection service="carpentry" />
      <CarpentryOverviewSection />
      <CarpentryServiceTypesSection />
      <CarpentrySignsSection />
      <CarpentryProcessSection />
      <CarpentryPropertyTypesSection />
      <CarpentryFaqSection />
      <RelatedServicesSection currentServiceSlug="carpentry" />
      <TownServiceAreasSection serviceName="Exterior Carpentry" variant="sand" />
      <CarpentryCtaSection />
    </div>
  );
}
