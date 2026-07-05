import PillarPage, { pillarMetadata } from "@/components/PillarPage";

const SLUG = "trusted-intelligence-infrastructure";

export const metadata = pillarMetadata(SLUG);

export default function Page() {
  return <PillarPage slug={SLUG} />;
}
