import { FlatRoofHeroSection } from "@/components/services/flat-roof/hero-section";
import { FlatRoofOverviewSection } from "@/components/services/flat-roofing-newark-nj/overview-section";
import { FlatRoofSystemsSection } from "@/components/services/flat-roofing-newark-nj/types-section";
import { FlatRoofRepairSection } from "@/components/services/flat-roofing-newark-nj/repair-section";
import { FlatRoofReplacementSection } from "@/components/services/flat-roofing-newark-nj/replacement-section";
import { FlatRoofProcessSection } from "@/components/services/flat-roofing-newark-nj/process-section";
import { FlatRoofCostSection } from "@/components/services/flat-roofing-newark-nj/cost-section";
import { FlatRoofCommercialEmergencySection } from "@/components/services/flat-roofing-newark-nj/commercial-emergency-section";
import { FlatRoofFaqSection } from "@/components/services/flat-roofing-newark-nj/faq-section";
import { FlatRoofCtaSection } from "@/components/services/flat-roofing-newark-nj/cta-section";
import { LocationNavigationSection } from "@/components/services/flat-roof/locations-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <FlatRoofHeroSection />
      <LocationNavigationSection />
      <FlatRoofOverviewSection />
      <FlatRoofSystemsSection />
      <FlatRoofRepairSection />
      <FlatRoofReplacementSection />
      <FlatRoofProcessSection />
      <FlatRoofCostSection />
      <FlatRoofCommercialEmergencySection />
      <FlatRoofFaqSection />
      <TownServiceAreasSection serviceName="Flat Roofing" currentTownSlug="newark" variant="dark" />
      <FlatRoofCtaSection />
    </div>
  );
}
