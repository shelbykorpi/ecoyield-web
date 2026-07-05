import { siteGraph } from "@/lib/schema";

/**
 * Site-wide entity graph. Rendered once in the root layout so every page
 * carries the connected Organization / Person / WebSite / SoftwareApplication
 * graph that anchors EcoYield.ai's identity and distinguishes it from
 * EcoYield.io.
 */
export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph()) }}
    />
  );
}
