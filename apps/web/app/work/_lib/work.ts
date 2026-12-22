import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Everything on the Work page: one markdown file per entry in _content/.
// Frontmatter holds what the index needs; the body is the entry's page.
//
//   name, kind, blurb   strings
//   start, end          "YYYY" or "YYYY-MM"; no end means ongoing
//   featured            show on the home page
//   supersedes          { name, href } of an archived predecessor

export type WorkEntry = {
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  start: string;
  end?: string;
  featured: boolean;
  supersedes?: { name: string; href: string };
  body: string;
};

const DIR = path.join(process.cwd(), "app/work/_content");

function read(file: string): WorkEntry {
  const { data, content } = matter(readFileSync(path.join(DIR, file), "utf8"));
  return {
    slug: file.replace(/\.md$/, ""),
    name: data.name,
    kind: data.kind,
    blurb: data.blurb,
    start: String(data.start),
    end: data.end === undefined ? undefined : String(data.end),
    featured: Boolean(data.featured),
    supersedes: data.supersedes,
    body: content,
  };
}

/** All entries, most recently started first. */
export function getWork(): WorkEntry[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .sort(
      (a, b) => b.start.localeCompare(a.start) || a.name.localeCompare(b.name),
    );
}

export function getWorkEntry(slug: string): WorkEntry | undefined {
  return getWork().find((e) => e.slug === slug);
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2025-01" -> "Jan 2025"; "2025" -> "2025". */
export function formatDate(d: string): string {
  const [y, m] = d.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

/** "Jan 2025 – now", "May 2022 – Feb 2024", "Mar – May 2024". */
export function formatRange(start: string, end?: string): string {
  if (!end) return `${formatDate(start)} – now`;
  const [sy, sm] = start.split("-");
  const [ey] = end.split("-");
  const from = sy === ey && sm ? MONTHS[Number(sm) - 1] : formatDate(start);
  return `${from} – ${formatDate(end)}`;
}

export const startYear = (e: WorkEntry) => Number(e.start.slice(0, 4));
