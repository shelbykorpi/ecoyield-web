/**
 * Renders one or more JSON-LD nodes as <script> tags. Use on any page to add
 * page-specific structured data (breadcrumbs, FAQ, Article, pillar graphs).
 */
export default function SchemaScript({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  const nodes = Array.isArray(data) ? data : [data];
  return (
    <>
      {nodes.map((node, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
        />
      ))}
    </>
  );
}
