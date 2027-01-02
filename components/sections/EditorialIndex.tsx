"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { EditorialMeta } from "@/content/editorials";

// Editorial index with topic filter (build prompt §4). Server page passes
// metadata only — body text never reaches the client bundle.

type Props = {
  posts: EditorialMeta[];
  topics: string[];
  byline: string;
};

function Card({ post, byline }: { post: EditorialMeta; byline: string }) {
  return (
    <Link className="editorial-index-card" href={`/editorials/${post.slug}/`}>
      <p className="label">{post.topic}</p>
      <h2>{post.title}</h2>
      <p className="editorial-summary">{post.summary}</p>
      <p className="editorial-meta">
        <time dateTime={post.date}>{post.date.slice(0, 10)}</time>
        {" · "}
        {byline}
        {" · "}
        {post.readingTime} min read
      </p>
    </Link>
  );
}

export function EditorialIndex({ posts, topics, byline }: Props) {
  const [topic, setTopic] = useState<string>("All");
  const filtered = useMemo(
    () => (topic === "All" ? posts : posts.filter((p) => p.topic === topic)),
    [posts, topic],
  );

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <p className="label">Editorials</p>
        <p className="text-lead">
          TODO(content): the editorial archive is not published yet.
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
          <Card key={post.slug} post={post} byline={byline} />
        ))}
      </div>
    </>
  );
}
