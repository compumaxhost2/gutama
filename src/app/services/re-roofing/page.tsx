import { ReRoofingCtaSection } from "@/components/services/re-roofing/cta-section";
import { ReRoofingFaqSection } from "@/components/services/re-roofing/faq-section";
import { ReRoofingHeroSection } from "@/components/services/re-roofing/hero-section";
import { ReRoofingOverviewSection } from "@/components/services/re-roofing/overview-section";
import { ReRoofingProcessSection } from "@/components/services/re-roofing/process-section";
import { ReRoofingMaterialsSection } from "@/components/services/re-roofing/materials-section";
import { ReRoofingSignsSection } from "@/components/services/re-roofing/reroofing-signs";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { ReRoofingAdvantagesSection } from "@/components/services/re-roofing/advantages-section";
import { ResidentialReRoofingSection } from "@/components/services/re-roofing/residential-reroofing";
import { LocationNavigationSection } from "@/components/services/re-roofing/locations-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <ReRoofingHeroSection />
      <ServiceGallerySection service="re-roofing" />
      <LocationNavigationSection />
      <ReRoofingOverviewSection />
      <ReRoofingSignsSection />
      <ReRoofingProcessSection />
      <ReRoofingMaterialsSection />
      <ReRoofingAdvantagesSection />
      <ResidentialReRoofingSection />
      <ReRoofingFaqSection />
      <RelatedServicesSection currentServiceSlug="re-roofing" />
      <TownServiceAreasSection serviceName="Roof Replacement" variant="sand" />
      <ReRoofingCtaSection />
    </div>
  );
}
