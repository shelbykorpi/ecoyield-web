import PillarPage, { pillarMetadata } from "@/components/PillarPage";

const SLUG = "spav-architecture";

export const metadata = pillarMetadata(SLUG);

export default function Page() {
  return <PillarPage slug={SLUG} />;
}
