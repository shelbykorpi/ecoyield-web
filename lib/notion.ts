import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";

const NOTION_API_KEY = process.env.NOTION_API_KEY;

export const notionEnabled = Boolean(NOTION_API_KEY);

export const notionClient = NOTION_API_KEY
  ? new Client({ auth: NOTION_API_KEY })
  : null;

export const n2m = NOTION_API_KEY
  ? new NotionToMarkdown({ notionClient: new Client({ auth: NOTION_API_KEY }) })
  : null;

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  contentMarkdown: string;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!notionClient || !process.env.NOTION_DATABASE_ID || !n2m) return [];

  const response = await notionClient.databases.query({
    database_id: process.env.NOTION_DATABASE_ID,
    sorts: [{ property: "Date", direction: "descending" }],
  });

  return Promise.all(
    response.results.map(async (page) => {
      const props = (page as { properties: Record<string, unknown> }).properties;
      const title =
        (props.Title as { title: { plain_text: string }[] })?.title?.[0]
          ?.plain_text ?? "";
      const description =
        (props.Description as { rich_text: { plain_text: string }[] })
          ?.rich_text?.[0]?.plain_text ?? "";
      const date =
        (props.Date as { date: { start: string } | null })?.date?.start ?? "";
      const tags =
        (props.Tags as { multi_select: { name: string }[] })?.multi_select?.map(
          (t) => t.name
        ) ?? [];

      const blocks = await n2m.pageToMarkdown(page.id);
      const md = n2m.toMarkdownString(blocks).parent;

      return {
        id: page.id,
        title,
        description,
        date,
        tags,
        contentMarkdown: md,
      };
    })
  );
}
