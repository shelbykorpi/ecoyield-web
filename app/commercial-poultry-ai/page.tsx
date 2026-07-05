import PillarPage, { pillarMetadata } from "@/components/PillarPage";

const SLUG = "commercial-poultry-ai";

export const metadata = pillarMetadata(SLUG);

export default function Page() {
  return <PillarPage slug={SLUG} />;
}
