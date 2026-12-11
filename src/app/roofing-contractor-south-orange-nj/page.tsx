import { TownRoofingPage } from "@/components/locations/town-roofing-page";
import { getTownPageBySlug } from "@/data/town-pages";
import { buildTownMetadata, townViewport } from "@/lib/town-seo";

const townData = getTownPageBySlug("south-orange");

export const metadata = buildTownMetadata(townData);
export const viewport = townViewport;

export default function Page() {
  return <TownRoofingPage data={townData} />;
}
