"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { editorials, topics, BYLINE, type Editorial } from "@/content/editorials";

// Editorial index with topic filter (build prompt §4). Renders an empty
// state until owner sign-off — no post goes live without it (docs/13).

function Card({ post }: { post: Editorial }) {
  return (
    <Link className="editorial-index-card" href={`/editorials/${post.slug}/`}>
      <p className="label">{post.topic}</p>
      <h2>{post.title}</h2>
      <p className="editorial-summary">{post.summary}</p>
      <p className="editorial-meta">
        <time dateTime={post.date}>{post.date.slice(0, 10)}</time>
        {" · "}
        {BYLINE}
        {" · "}
        {post.readingTime} min read
      </p>
    </Link>
  );
}

export function EditorialIndex() {
  const [topic, setTopic] = useState<string>("All");
  const filtered = useMemo(
    () => (topic === "All" ? editorials : editorials.filter((p) => p.topic === topic)),
    [topic],
  );

  if (editorials.length === 0) {
    return (
      <div className="empty-state">
        <p className="label">Editorials</p>
        <p className="text-lead">
          TODO(content): the editorial archive opens once CDE confirms
          ownership of each piece (docs/13). Nothing is published before
          sign-off.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter by topic">
        {["All", ...topics].map((t) => (
          <button
            key={t}
            type="button"
            className={`chip${topic === t ? " is-active" : ""}`}
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="editorial-index-grid">
        {filtered.map((post) => (
          <Card key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
