import { RoofRemovalCtaSection } from "@/components/services/roof-removal/cta-section";
import { RoofRemovalFaqSection } from "@/components/services/roof-removal/faq-section";
import { RoofRemovalHeroSection } from "@/components/services/roof-removal/hero-section";
import { RoofRemovalOverviewSection } from "@/components/services/roof-removal/overview-section";
import { RoofRemovalProcessSection } from "@/components/services/roof-removal/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { RoofRemovalSignsSection } from "@/components/services/roof-removal/signs-section";
import { RoofRemovalVsOverlaySection } from "@/components/services/roof-removal/comparision";
import { ResidentialRoofRemovalSection } from "@/components/services/roof-removal/residential-roofremoval";
import { LocationNavigationSection } from "@/components/services/roof-removal/locations-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <RoofRemovalHeroSection />
      <ServiceGallerySection service="roof-removal" />
      <LocationNavigationSection />
      <RoofRemovalOverviewSection />
      <RoofRemovalSignsSection />
      <RoofRemovalVsOverlaySection />
      <RoofRemovalProcessSection />
      <ResidentialRoofRemovalSection />
      <RoofRemovalFaqSection />
      <RelatedServicesSection currentServiceSlug="roof-removal" />
      <TownServiceAreasSection serviceName="Roof Removal & Tear-Off" variant="sand" />
      <RoofRemovalCtaSection />
    </div>
  );
}
