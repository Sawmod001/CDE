// Editorials data (content-as-code, phase 1).
// NOTHING here ships until owner sign-off (docs/13, docs/09 K): the 33
// migrated posts carry unconfirmed provenance and the shown authors do not
// match reality. The list stays empty until CDE approves each piece.
// When approved, entries carry: slug, title, summary, topic, date, readingTime.

export type Editorial = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  date: string; // ISO 8601
  readingTime: number; // minutes
  body: string[]; // paragraphs; long pieces split into headed sections
};

export const editorials: Editorial[] = [
  // TODO(content): approved editorials, added one by one after owner sign-off
];

export const topics = [
  ...new Set(editorials.map((post) => post.topic)),
];

/** Neutral byline until ownership is confirmed (build prompt §4). */
export const BYLINE = "CDE";
