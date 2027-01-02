// One-off: fetch every published post from the live WordPress REST API
// (cde.ac) and dump raw JSON for the editorial import (docs/13 step 1).
// Run: node scripts/fetch-wp-posts.mjs
import { writeFile } from "node:fs/promises";

const BASE = "https://cde.ac/wp-json/wp/v2";

async function get(path) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "User-Agent": "cde-website-migration/1.0" },
  });
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return res.json();
}

const posts = [];
for (let page = 1; page <= 10; page += 1) {
  const batch = await get(`/posts?per_page=100&page=${page}&status=publish`);
  posts.push(...batch);
  if (batch.length < 100) break;
}

const categories = await get("/categories?per_page=100");
const tags = await get("/tags?per_page=100");

await writeFile(
  "scripts/wp-posts-raw.json",
  JSON.stringify({ posts, categories, tags }, null, 2),
  "utf8",
);

// Summary for the migration log.
const catName = (id) => categories.find((c) => c.id === id)?.name ?? `?${id}`;

console.log(`posts: ${posts.length}`);
for (const p of posts) {
  const html = p.content.rendered;
  const tagsUsed = [...new Set((html.match(/<[a-z][a-z0-9]*/gi) ?? []).map((t) => t.toLowerCase()))];
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  console.log(
    [
      p.slug,
      p.date.slice(0, 10),
      p.categories.map(catName).join("+"),
      `${words}w`,
      `paras:${(html.match(/<\/p>/g) ?? []).length}`,
      `html:${tagsUsed.join(",")}`,
      p.title.rendered.slice(0, 50),
    ].join(" | "),
  );
}
