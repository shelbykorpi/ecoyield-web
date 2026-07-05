import PillarPage, { pillarMetadata } from "@/components/PillarPage";

const SLUG = "barn-intelligence";

export const metadata = pillarMetadata(SLUG);

export default function Page() {
  return <PillarPage slug={SLUG} />;
}
