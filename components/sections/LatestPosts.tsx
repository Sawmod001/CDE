import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

// Home section 8 — Blog / latest posts (build prompt §3): compact list of
// six (date, title, tag), deliberately different in shape from section 6.
// ASSUMPTION (docs/09 P): Editorials and Blog are different content until
// the owner says otherwise — then merge. No posts ship without sign-off.

const PLACEHOLDER_POSTS = Array.from({ length: 6 }, (_, i) => ({
  tag: "TODO(content)",
  title: "TODO(content): post title",
  date: "TODO(content): date",
  key: i,
}));

export function LatestPosts() {
  return (
    <Reveal as="section" className="section section--paper-2">
      <div className="container-page">
        <header className="section-head section-head--row">
          <div>
            <p className="label">07 / Blog</p>
            <h2>Latest from the blog</h2>
            <p className="section-head-note">
              TODO(content): confirm blog differs from editorials (docs/09 P)
            </p>
          </div>
          <Link className="btn btn--link" href="/editorials/">
            All posts <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </header>

        <ul className="post-list">
          {PLACEHOLDER_POSTS.map((post, i) => (
            <li
              key={post.key}
              className="post-row"
              style={{ "--i": Math.min(i, 5) } as React.CSSProperties}
            >
              <time className="post-date">{post.date}</time>
              <span className="post-tag label">{post.tag}</span>
              <span className="post-title">{post.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
