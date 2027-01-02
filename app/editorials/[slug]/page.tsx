import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { editorials, BYLINE } from "@/content/editorials";

// Editorial article template (build prompt §4): byline, date, reading time,
// table of contents for long pieces, related pieces. Migrated posts show the
// neutral "CDE" byline until ownership is confirmed. With the list empty,
// every slug 404s until CDE signs off (docs/13).

type Props = { params: Promise<{ slug: string }> };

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
  const long = post.body.length > 4;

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
          {long ? (
            <nav className="article-toc" aria-labelledby="toc-heading">
              <h2 id="toc-heading" className="label">
                Contents
              </h2>
              <ol>
                {post.body.slice(0, 6).map((para, i) => (
                  <li key={i}>
                    <a href={`#para-${i}`}>{para.slice(0, 48)}…</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="article-body">
            {post.body.map((para, i) => (
              <p key={i} id={`para-${i}`}>
                {para}
              </p>
            ))}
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
