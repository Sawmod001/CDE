import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { editorials, BYLINE, type EditorialBlock } from "@/content/editorials";

// Editorial article template (build prompt §4): byline, date, reading time,
// table of contents for long pieces, related pieces. Migrated posts show the
// neutral "CDE" byline until ownership is confirmed (docs/09 K).

type Props = { params: Promise<{ slug: string }> };

/** Plain text of an HTML block (TOC labels), entities decoded. */
function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

type TocItem = { id: string; text: string };
type RenderedBlock =
  | Extract<EditorialBlock, { kind: "image" }>
  | { kind: "html"; id: string; html: string };

/**
 * Prepare a body for rendering:
 * - body headings are demoted one level (h3/h4 -> h2/h3) so the page reads
 *   h1 -> h2 with no skipped levels (docs/08 a11y), while CSS keeps their
 *   original visual size;
 * - headings get anchor ids for the table of contents;
 * - when a piece has fewer than two headings, the TOC falls back to the
 *   first few paragraphs (original template behaviour).
 */
function prepareBody(body: EditorialBlock[]): { toc: TocItem[]; blocks: RenderedBlock[] } {
  const headingCount = body.reduce(
    (n, block) =>
      block.kind === "html" ? n + (block.html.match(/<h[34]\b/g) ?? []).length : n,
    0,
  );
  const useHeadings = headingCount >= 2;

  const toc: TocItem[] = [];
  const blocks: RenderedBlock[] = [];
  let h = 0;

  body.forEach((block, i) => {
    if (block.kind === "image") {
      blocks.push(block);
      return;
    }
    // demote first, then annotate ids (only when the TOC will link to them)
    let html = block.html
      .replace(/<\/?h3\b/g, (m) => m.replace("h3", "h2"))
      .replace(/<\/?h4\b/g, (m) => m.replace("h4", "h3"));
    if (useHeadings) {
      html = html.replace(
        /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g,
        (full, tag, attrs, inner) => {
          const text = stripTags(inner);
          if (!text) return full; // empty heading: keep, no anchor
          const id = `sec-${h++}`;
          toc.push({ id, text });
          return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
        },
      );
    }
    blocks.push({ kind: "html", id: `block-${i}`, html });
  });

  if (!useHeadings) {
    for (const block of blocks) {
      if (toc.length >= 6) break;
      if (block.kind === "html") {
        const text = stripTags(block.html);
        if (text) toc.push({ id: block.id, text: text.slice(0, 48) });
      }
    }
  }

  return { toc, blocks };
}

export async function generateStaticParams() {
  return editorials.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = editorials.find((p) => p.slug === slug);
  if (!post) return { title: "Editorial not found" };
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/editorials/${post.slug}/` },
  };
}

export default async function EditorialPage({ params }: Props) {
  const { slug } = await params;
  const post = editorials.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = editorials.filter((p) => p.slug !== post.slug).slice(0, 2);
  // Long piece = about 500 words or more. Block count is unreliable: some
  // migrated posts wrap their whole body in one WordPress group block.
  const long = post.readingTime >= 3;
  const { toc, blocks } = prepareBody(post.body);

  // Article JSON-LD — only the visible piece (build prompt §6).
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Organization", name: BYLINE },
    publisher: { "@type": "Organization", name: "C.D-E" },
    mainEntityOfPage: `/editorials/${post.slug}/`,
  };

  return (
    <ViewTransition>
      <main id="main">
        <article className="article">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
        <header className="page-hero">
          <div className="container-page">
            <p className="label">{post.topic}</p>
            <h1>{post.title}</h1>
            <p className="editorial-meta">
              {BYLINE}
              {" · "}
              <time dateTime={post.date}>{post.date.slice(0, 10)}</time>
              {" · "}
              {post.readingTime} min read
            </p>
          </div>
        </header>

        <div className="container-page article-grid">
          {long && toc.length > 1 ? (
            <nav className="article-toc" aria-labelledby="toc-heading">
              <h2 id="toc-heading" className="label">
                Contents
              </h2>
              <ol>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      {item.text}
                      {item.text.length >= 48 ? "…" : ""}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="article-body">
            {blocks.map((block, i) =>
              block.kind === "image" ? (
                <figure key={i}>
                  <Image
                    src={block.src}
                    alt={block.alt}
                    width={block.width}
                    height={block.height}
                    sizes="(min-width: 64rem) 640px, 100vw"
                  />
                </figure>
              ) : (
                <div
                  key={i}
                  id={block.id}
                  dangerouslySetInnerHTML={{ __html: block.html }}
                />
              ),
            )}
          </div>
        </div>

        {related.length > 0 ? (
          <footer className="container-page section">
            <hr className="rule" />
            <p className="label">Related pieces</p>
            <ul className="post-list">
              {related.map((p) => (
                <li key={p.slug} className="post-row">
                  <Link href={`/editorials/${p.slug}/`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </footer>
        ) : null}
        </article>
      </main>
    </ViewTransition>
  );
}
