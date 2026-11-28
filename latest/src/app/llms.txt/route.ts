import { blogPosts } from "@/data/blog";
import { catalogData, categories } from "@/data/catalog";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const lines: string[] = [
    "# RoboCollective.ai",
    "",
    "> RoboCollective.ai is a robot marketplace for buying, renting and reselling robots from trusted makers worldwide, professionally delivered, set up and supported. Founded in 2024 by John Hazlewood, it is part of FloLabs Innovations Group.",
    "",
    "## Main pages",
    "",
    `- [Shop](${absoluteUrl("/shop")}): Full catalog of humanoid robots, robodogs, industrial arms, drones and more`,
    `- [Rent](${absoluteUrl("/rent")}): Robot rentals for events, temporary projects and pilot programs`,
    `- [Resell](${absoluteUrl("/resell")}): Move idle robots to trusted buyers and recover capital`,
    `- [About](${absoluteUrl("/about")}): Mission and story of RoboCollective.ai`,
    `- [Contact](${absoluteUrl("/contact")}): Quotes, rentals and support requests`,
    `- [Blog](${absoluteUrl("/blog")}): Guides and insights`,
  ];

  for (const category of categories) {
    const groups = catalogData[category.id];
    if (!groups || groups.length === 0) continue;
    lines.push("", `## ${category.title}`, "");
    for (const group of groups) {
      for (const product of group.products) {
        if (category.id === "humanoid" && product.id === "h1") continue; // same page as /products/g1
        lines.push(`- [${product.name}](${absoluteUrl(`/products/${product.id}`)}): ${product.description}`);
      }
    }
  }

  lines.push("", "## Blog posts", "");
  for (const post of blogPosts) {
    lines.push(`- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`);
  }

  return `${lines.join("\n")}\n`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
