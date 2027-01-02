// One-off migration: build content/editorials.ts from the WordPress REST
// export (scripts/wp-posts-raw.json, produced by fetch-wp-posts.mjs).
// Docs/13 step 1-3: 30 editorials (categories Editorials + Global Outlook)
// migrate as they are — full body, original dates, original slugs. The 3
// vacancies are a separate content type and stay out of the feed (docs/13
// step 7; owner decision 2 Jan 2027).
//
// What this does, in order:
//  1. filters the 30 editorial posts (category 1 or 8)
//  2. downloads every inline image to public/images/editorials/<slug>/
//  3. sanitizes each top-level HTML block: strips WordPress classes, styles
//     and wrappers; keeps p, a, em, strong, sup, br, ul, ol, li, h2-h4, hr,
//     figure; rewrites internal cde.ac links to site paths
//  4. splits <figure><img></figure> out into image blocks (rendered with
//     next/image, rule 10)
//  5. decodes entities in title/summary, computes reading time
//  6. writes content/editorials.ts (newest first)
//
// Run: node scripts/import-editorials.mjs
import { readFile, writeFile, mkdir, readdir, rm, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RAW = "scripts/wp-posts-raw.json";
const OUT = "content/editorials.ts";
const IMG_DIR = "public/images/editorials";

// Alt text for inline images (written2 Jan 2027 after viewing every
// download; all 15 had empty alt on WordPress — rule 4 requires alt).
// Keyed by original src URL.
const IMAGE_ALTS = {
  "https://cdn-images-1.medium.com/max/1200/1*U0hZJZS7iwueoAjY4-Nr7g.png":
    "Two-panel illustration captioned \u201cCash Flow Uncertainty\u201d, showing teams seated at tables on either side of a divide.",
  "https://cde.ac/wp-content/uploads/2026/07/image-2.jpg":
    "Dark photograph of professionals gathered around a glowing digital table beneath a world map overlaid with security icons.",
  "https://cde.ac/wp-content/uploads/2026/07/image-1.jpg":
    "Men in suits discussing in front of a teal wall board covered with diagrams and charts.",
  "https://cde.ac/wp-content/uploads/2026/07/magnific__lifelike-photo-of-diverse-african-and-european-sta__98022.png":
    "Business meeting in which a woman presents a bar chart to colleagues seated around a table.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_diverse-african-and-europ_J9rKHNWOq4.png":
    "Meeting room where a presenter points at a \u201cCustomer Acquisition Cost\u201d funnel diagram on a screen.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_create-animated-images-an_gJbHiQdSXO.png":
    "Graphic titled \u201cCustomer Acquisition SMEs\u201d with icons of desks and charts beside a faint outline of Africa.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_professional-african-star_DBRzfHApcl.png":
    "Boardroom meeting in which a group reviews a presentation on a screen reading \u201cTalent and Recruiter\u201d.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_thriving-startup-ecosyste_43xgc8t9Aa.png":
    "Illustration of people watering a large tree together while others look on.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_diverse-group-of-african-_kLt4oKX16B.png":
    "Meeting around a table with glowing blue orbs labelled \u201cAI\u201d floating above the participants.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_conceptual-illustration-o_Te9f4N5VNR.png":
    "Illustration of a maze with the European Union flag on one side and the Nigerian flag on the other.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific__diverse-group-of-african-and-european-startup-foun__54612.png":
    "Team seated around an office table reviewing printed charts and graphs.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific__animated-scene-of-startup-founders-juggling-coins-__54613.png":
    "Illustration of three founders tossing banknotes and coins into the air in front of a map of Europe.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_diverse-african-and-europ_PiHr75r42C.png":
    "Diverse group of professionals in discussion with laptops open around a long table in a bright office.",
  "https://cde.ac/wp-content/uploads/2026/06/magnific_allafrican-founders-colla_KjdmHoCkqp.png":
    "Four colleagues in conversation around a laptop at an office table.",
  "https://cde.ac/wp-content/uploads/2026/06/Cut-the-costs-now.png":
    "Cartoon of a businessman sinking into a whirlpool of coins beneath a wooden sign reading \u201cHigh Cost Operations\u201d.",
};

const raw = JSON.parse(await readFile(RAW, "utf8"));
const cats = new Map(raw.categories.map((c) => [c.id, c.name]));
const posts = raw.posts
  .filter((p) => p.categories.includes(1) || p.categories.includes(8))
  .sort((a, b) => (a.date < b.date ? 1 : -1)); // newest first

// ---------- helpers ----------

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

/** Split rendered content into top-level element blocks (depth tracking). */
function splitTopLevel(html) {
  const blocks = [];
  const tagRe = /<(\/?)([a-z][a-z0-9]*)\b([^>]*?)(\/?)>/gi;
  let depth = 0;
  let start = -1;
  let m;
  let last = 0;
  const pushText = (text) => {
    if (depth === 0 && /\S/.test(text)) blocks.push({ raw: `<p>${text.trim()}</p>` });
  };
  while ((m = tagRe.exec(html))) {
    const [full, closing, name, , selfClose] = m;
    const tag = name.toLowerCase();
    if (depth === 0 && !closing) {
      const between = html.slice(last, m.index);
      pushText(between);
      start = m.index;
    }
    const isVoid = VOID.has(tag) || selfClose === "/";
    if (!closing && !isVoid) depth += 1;
    if (closing && !isVoid) depth -= 1;
    if (depth === 0 && start >= 0) {
      blocks.push({ raw: html.slice(start, m.index + full.length) });
      start = -1;
    }
    last = m.index + full.length;
  }
  pushText(html.slice(last));
  return blocks.map((b) => b.raw.trim()).filter(Boolean);
}

/** Strip WP classes/styles/wrappers; keep semantic tags + safe attributes. */
function sanitize(block) {
  let html = block;
  // unwrap group wrappers (wp-block-group etc.), drop scripts/styles
  html = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "");
  html = html.replace(/<\/?div\b[^>]*>/gi, "");
  html = html.replace(/<sup>\s*<\/sup>/g, "");
  // rebuild every tag with an allowlist of attributes
  html = html.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (full, tag, attrs) => {
    const t = tag.toLowerCase();
    const keep = [];
    const attrRe = /([a-zA-Z-]+)\s*=\s*"([^"]*)"/g;
    let a;
    while ((a = attrRe.exec(attrs))) {
      const name = a[1].toLowerCase();
      const value = a[2];
      if (t === "a" && name === "href") keep.push(`href="${rewriteHref(value)}"`);
      if (t === "img" && ["src", "alt", "width", "height"].includes(name)) keep.push(`${name}="${value}"`);
      if (t === "sup" || t === "sub") { /* no attributes needed */ }
    }
    if (t === "img" && !keep.some((k) => k.startsWith("src="))) return "";
    return `<${t}${keep.length ? " " + keep.join(" ") : ""}>`;
  });
  return html.trim();
}

/** Internal cde.ac links become site paths; everything else stays as is. */
function rewriteHref(href) {
  const m = href.match(/^https?:\/\/(?:www\.)?cde\.ac(?:\/(.*))?$/i);
  if (m) return m[1] ? `/${m[1]}` : "/";
  return href;
}

/** Extract a figure/bare img block into an image descriptor, else null. */
function extractImage(block) {
  const imgMatch = block.match(/<img\b[^>]*>/i);
  if (!imgMatch) return null;
  const isFigure = /^\s*<figure\b/i.test(block);
  const afterImg = block.slice(block.indexOf(imgMatch[0]) + imgMatch[0].length).replace(/<\/?figure>/gi, "").trim();
  if (!isFigure && afterImg) return null; // bare img with sibling content: keep as HTML
  const tag = imgMatch[0];
  const attr = (name) => {
    const m = tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"));
    return m ? m[1] : "";
  };
  return { src: attr("src"), alt: attr("alt"), width: attr("width"), height: attr("height") };
}

/**
 * Fetch (or reuse) an inline image and re-encode it for the repo:
 * photos become JPEG (quality 82), true transparency stays PNG.
 * WordPress serves photographic PNGs at 1-3 MB each; the repo copy should
 * not. Returns the public path plus intrinsic dimensions.
 */
async function downloadImage(url, slug, index) {
  const base = `${slug}-${index}`;
  const existing = (await readdir(IMG_DIR)).find((f) => f.startsWith(`${base}.`));
  let source;
  if (existing) {
    source = await readFile(path.join(IMG_DIR, existing)); // already downloaded: reuse
  } else {
    const res = await fetch(url, { headers: { "User-Agent": "cde-website-migration/1.0" } });
    if (!res.ok) throw new Error(`image ${url} -> ${res.status}`);
    source = Buffer.from(await res.arrayBuffer());
  }

  // Pick the final format: true transparency stays PNG, everything else
  // becomes JPEG (WordPress serves photographic PNGs at 1-3 MB each).
  const meta = await sharp(source).metadata();
  let outExt = ".jpg";
  if (meta.hasAlpha) {
    const alpha = await sharp(source).extractChannel("alpha").raw().toBuffer();
    if (alpha.some((v) => v < 255)) outExt = ".png";
  }

  if (existing && path.extname(existing) === outExt) {
    // already processed by a previous run
    return { dest: path.join(IMG_DIR, existing), width: meta.width, height: meta.height };
  }

  const output =
    outExt === ".png"
      ? await sharp(source).png({ compressionLevel: 9 }).toBuffer()
      : await sharp(source).jpeg({ quality: 82, mozjpeg: true }).toBuffer();

  const dest = path.join(IMG_DIR, `${base}${outExt}`);
  const tmp = `${dest}.tmp`;
  await writeFile(tmp, output); // write beside, then swap: never overwrite in place
  if (existing) await rm(path.join(IMG_DIR, existing), { force: true });
  await rename(tmp, dest);

  const final = await sharp(dest).metadata();
  return { dest, width: final.width, height: final.height };
}

function summarise(excerptHtml) {
  const text = stripTags(excerptHtml);
  if (text.length <= 200) return text;
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [];
  let acc = "";
  for (const s of sentences) {
    if ((acc + s).trim().length > 200 && acc) break;
    acc += s;
  }
  if (acc.trim().length >= 100) return acc.trim();
  const cut = text.slice(0, 170);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function readingTime(html) {
  const words = stripTags(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// ---------- main ----------

await mkdir(IMG_DIR, { recursive: true });

const entries = [];
const warnings = [];

for (const post of posts) {
  const slug = post.slug;
  const title = stripTags(post.title.rendered);
  const summary = summarise(post.excerpt.rendered);
  const topic = post.categories.map((id) => cats.get(id)).filter(Boolean)[0] ?? "Editorials";
  const body = [];
  let imgIndex = 0;

  const blocks = splitTopLevel(post.content.rendered);
  // sanity: round-trip check — if the splitter lost content, keep one block
  const joined = blocks.join("");
  const original = post.content.rendered.replace(/>\s+</g, "><").trim();
  if (stripTags(joined) !== stripTags(original)) {
    warnings.push(`${slug}: splitter round-trip mismatch — falling back to single block`);
    blocks.length = 0;
    blocks.push(post.content.rendered);
  }

  for (const rawBlock of blocks) {
    const image = extractImage(rawBlock);
    if (image && image.src) {
      imgIndex += 1;
      const { dest, width, height } = await downloadImage(image.src, slug, imgIndex);
      // public/ is the web root: the URL starts at /images/...
      const publicSrc = `/${dest.split(path.sep).join("/").replace(/^public\//, "")}`;
      body.push({
        kind: "image",
        src: publicSrc,
        alt: image.alt || IMAGE_ALTS[image.src] || "",
        width: Number(image.width) || width,
        height: Number(image.height) || height,
      });
      if (!image.alt && !IMAGE_ALTS[image.src]) warnings.push(`${slug}: image has no alt text: ${image.src}`);
      continue;
    }
    const html = sanitize(rawBlock);
    if (html) body.push({ kind: "html", html });
  }

  entries.push({
    slug,
    title,
    summary,
    topic,
    date: post.date,
    readingTime: readingTime(post.content.rendered),
    body,
  });
}

// ---------- emit ----------

function emitString(value) {
  return JSON.stringify(value);
}

function emitBlock(block) {
  if (block.kind === "image") {
    return [
      "    {",
      `      kind: "image",`,
      `      src: ${emitString(block.src)},`,
      `      alt: ${emitString(block.alt)},`,
      `      width: ${block.width},`,
      `      height: ${block.height},`,
      "    },",
    ].join("\n");
  }
  return `    { kind: "html", html: ${emitString(block.html)} },`;
}

function emitEntry(e) {
  return [
    "  {",
    `    slug: ${emitString(e.slug)},`,
    `    title: ${emitString(e.title)},`,
    `    summary: ${emitString(e.summary)},`,
    `    topic: ${emitString(e.topic)},`,
    `    date: ${emitString(e.date)},`,
    `    readingTime: ${e.readingTime},`,
    "    body: [",
    e.body.map(emitBlock).join("\n"),
    "    ],",
    "  },",
  ].join("\n");
}

const out = `// Editorials data (content-as-code, phase 1).
// Imported in full from the published WordPress site (cde.ac REST API) on
// 2 January 2027: 30 pieces, original titles, dates, slugs and body text.
// The 3 vacancies are a separate content type and are not in this feed
// (docs/13). Regenerate with \`node scripts/import-editorials.mjs\` after
// \`node scripts/fetch-wp-posts.mjs\`.
// Open: provenance/byline per post is still to confirm (docs/09 K); the
// byline stays the neutral "CDE" until then.

export type EditorialBlock =
  | { kind: "html"; html: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number };

export type Editorial = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  date: string; // ISO 8601
  readingTime: number; // minutes
  body: EditorialBlock[]; // sanitized HTML paragraphs / inline images
};

/** Metadata only — safe to pass to client components (no body text). */
export type EditorialMeta = Omit<Editorial, "body">;

export const editorials: Editorial[] = [
${entries.map(emitEntry).join("\n")}
];

export const topics = [
  ...new Set(editorials.map((post) => post.topic)),
];

/** Neutral byline until ownership is confirmed (build prompt §4). */
export const BYLINE = "CDE";
`;

await writeFile(OUT, out, "utf8");

console.log(`wrote ${entries.length} editorials to ${OUT}`);
console.log(`images in ${IMG_DIR}: ${(await import("node:fs")).readdirSync(IMG_DIR).length}`);
for (const w of warnings) console.log(`WARN: ${w}`);
