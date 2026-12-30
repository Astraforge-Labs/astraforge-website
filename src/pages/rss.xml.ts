import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
export async function GET(context: APIContext) {
  const items = [
    ...(await getCollection("publications")),
    ...(await getCollection("projects")),
  ].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return rss({
    title: "AstraForge Labs",
    description: "Research notes and open-source project updates",
    site: context.site!,
    items: items.map((e) => ({
      title: e.data.title,
      pubDate: e.data.date,
      description: e.data.summary,
      link: `/${e.collection}/${e.id}/`,
    })),
  });
}
