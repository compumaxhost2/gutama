import { EmergencyRepairHeroSection } from "@/components/services/emergency-repair/hero-section";
import { EmergencyRepairOverviewSection } from "@/components/services/emergency-roof-repair-newark-nj/overview-section";
import { EmergencyRepairSignsSection } from "@/components/services/emergency-roof-repair-newark-nj/signs-section";
import { EmergencyLeakRepairSection } from "@/components/services/emergency-roof-repair-newark-nj/roofleaks-section";
import { EmergencyRoofTarpSection } from "@/components/services/emergency-roof-repair-newark-nj/rooftarp-section";
import { StormDamageRepairSection } from "@/components/services/emergency-roof-repair-newark-nj/stormdamagerepair-section";
import { EmergencyRepairPropertyTypesSection } from "@/components/services/emergency-roof-repair-newark-nj/residential-commercial-section";
import { EmergencyRepairProcessSection } from "@/components/services/emergency-roof-repair-newark-nj/process-section";
import { EmergencyRepairCostSection } from "@/components/services/emergency-roof-repair-newark-nj/repair-cost-section";
import { EmergencyRepairInsuranceSection } from "@/components/services/emergency-roof-repair-newark-nj/insurance-section";
import { EmergencyRepairFaqSection } from "@/components/services/emergency-roof-repair-newark-nj/faq-section";
import { EmergencyRepairCtaSection } from "@/components/services/emergency-roof-repair-newark-nj/cta-section";
import { LocationNavigationSection } from "@/components/services/emergency-repair/locations-section";
import { TownServiceAreasSection } from "@/components/services/town-service-areas-section";

export default function Page() {
  return (
    <div className="bg-stone-100 text-stone-900 selection:bg-secondary/30">
      <EmergencyRepairHeroSection />
      <LocationNavigationSection />
      <EmergencyRepairOverviewSection />
      <EmergencyRepairSignsSection />
      <EmergencyLeakRepairSection />
      <EmergencyRoofTarpSection />
      <StormDamageRepairSection />
      <EmergencyRepairPropertyTypesSection />
      <EmergencyRepairProcessSection />
      <EmergencyRepairCostSection />
      <EmergencyRepairInsuranceSection />
      <EmergencyRepairFaqSection />
      <TownServiceAreasSection serviceName="Emergency Roof Repair" currentTownSlug="newark" variant="sand" />
      <EmergencyRepairCtaSection />
    </div>
  );
}
