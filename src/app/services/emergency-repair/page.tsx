import { EmergencyRepairCtaSection } from "@/components/services/emergency-repair/cta-section";
import { EmergencyRepairFaqSection } from "@/components/services/emergency-repair/faq-section";
import { EmergencyRepairHeroSection } from "@/components/services/emergency-repair/hero-section";
import { EmergencyRepairOverviewSection } from "@/components/services/emergency-repair/overview-section";
import { EmergencyRepairProcessSection } from "@/components/services/emergency-repair/process-section";
import { RelatedServicesSection } from "@/components/services/related-services-section";
import { ServiceGallerySection } from "@/components/services/service-gallery-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";
import { EmergencyRepairSignsSection } from "@/components/services/emergency-repair/signs-section";
import { EmergencyRepairTypesSection } from "@/components/services/emergency-repair/services-section";
import { EmergencyRepairPropertyTypesSection } from "@/components/services/emergency-repair/residentialandcommercial-section";
import { LocationNavigationSection } from "@/components/services/emergency-repair/locations-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <EmergencyRepairHeroSection />
      <ServiceGallerySection service="emergency-repair" />
      <LocationNavigationSection />
      <EmergencyRepairOverviewSection />
      <EmergencyRepairSignsSection />
      <EmergencyRepairTypesSection />
      <EmergencyRepairProcessSection />
      <EmergencyRepairPropertyTypesSection />
      <EmergencyRepairFaqSection />
      <RelatedServicesSection currentServiceSlug="emergency-repair" />
      <TownServiceAreasSection serviceName="Emergency Roof Repair" variant="sand" />
      <EmergencyRepairCtaSection />
    </div>
  );
}
