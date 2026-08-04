import { LMS, BEST_LISTS, COMPARISONS } from "../data/products.js";
import { getCollection } from "astro:content";

const SITE = "https://roomforgolf.com";

export async function GET() {
  const guides = await getCollection("guides");
  const staticPaths = [
    "/", "/configurator", "/compare", "/tools", "/launch-monitors", "/best",
    "/guides", "/about", "/methodology", "/how-we-make-money", "/contact", "/privacy",
    "/how-much-does-a-golf-simulator-cost", "/what-size-room-do-i-need", "/is-a-golf-simulator-worth-it",
  ];
  const urls = [
    ...staticPaths,
    ...LMS.map((l) => `/launch-monitors/${l.id}`),
    ...BEST_LISTS.map((b) => `/best/${b.slug}`),
    ...COMPARISONS.map((c) => `/compare/${c.a}-vs-${c.b}`),
    ...guides.map((g) => `/guides/${g.slug}`),
  ];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
