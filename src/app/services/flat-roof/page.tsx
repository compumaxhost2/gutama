import { FlatRoofCtaSection } from "@/components/services/flat-roof/cta-section";
import { FlatRoofFaqSection } from "@/components/services/flat-roof/faq-section";
import { FlatRoofHeroSection } from "@/components/services/flat-roof/hero-section";
import { FlatRoofOverviewSection } from "@/components/services/flat-roof/overview-section";
import { FlatRoofProcessSection } from "@/components/services/flat-roof/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { FlatRoofTypesSection } from "@/components/services/flat-roof/flatroof-types-section";
import { FlatRoofResidentialCommercialSection } from "@/components/services/flat-roof/residential-commercial-section";
import { LocationNavigationSection } from "@/components/services/flat-roof/locations-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <FlatRoofHeroSection />
      <LocationNavigationSection />
      <FlatRoofOverviewSection />
      <FlatRoofTypesSection />
      <FlatRoofProcessSection />
      <FlatRoofResidentialCommercialSection />
      <ServiceGallerySection service="flat-roof" />
      <FlatRoofFaqSection />
      <RelatedServicesSection currentServiceSlug="flat-roof" />
      <TownServiceAreasSection serviceName="Flat Roofing" variant="sand" />
      <FlatRoofCtaSection />
    </div>
  );
}
