import { RoofRemovalHeroSection } from "@/components/services/roof-removal/hero-section";
import { RoofRemovalOverviewSection } from "@/components/services/roof-removal-newark-nj/overview-section";
import { RoofRemovalResidentialCommercialSection } from "@/components/services/roof-removal-newark-nj/residentialcommercial-section";
import { RoofRemovalMaterialTypesSection } from "@/components/services/roof-removal-newark-nj/materialtypes-section";
import { RoofRemovalProcessSection } from "@/components/services/roof-removal-newark-nj/process-section";
import { RoofRemovalCostSection } from "@/components/services/roof-removal-newark-nj/cost-section";
import { RoofRemovalInfoSection } from "@/components/services/roof-removal-newark-nj/info-section";
import { RoofRemovalFaqSection } from "@/components/services/roof-removal-newark-nj/faq-section";
import { RoofRemovalCtaSection } from "@/components/services/roof-removal-newark-nj/cta-section";
import { LocationNavigationSection } from "@/components/services/roof-removal/locations-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <RoofRemovalHeroSection
        title="Roof Removal & Roof Tear-Off"
        accent="in Newark, NJ"
      />
      <LocationNavigationSection />
      <RoofRemovalOverviewSection />
      <RoofRemovalResidentialCommercialSection />
      <RoofRemovalMaterialTypesSection />
      <RoofRemovalProcessSection />
      <RoofRemovalCostSection />
      <RoofRemovalInfoSection />
      <RoofRemovalFaqSection />
      <TownServiceAreasSection serviceName="Roof Removal & Tear-Off" currentTownSlug="newark" variant="sand" />
      <RoofRemovalCtaSection />
    </div>
  );
}
