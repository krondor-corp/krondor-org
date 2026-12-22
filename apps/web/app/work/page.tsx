import type { Metadata } from "next";
import { type WorkEntry, getWork, startYear } from "./_lib/work";
import { WorkIndex } from "./_lib/work-index";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Products, open source tools, client work and roles from Krondor Corp and Alex Miller.",
};

// Group entries under the year they started, newest first.
function byYear(entries: WorkEntry[]) {
  const groups = new Map<number, WorkEntry[]>();
  for (const e of entries) {
    const y = startYear(e);
    groups.set(y, [...(groups.get(y) ?? []), e]);
  }
  return Array.from(groups.entries());
}

export default function Work() {
  return (
    <article>
      <h1 className="sr-only">Work</h1>

      {byYear(getWork()).map(([year, entries]) => (
        <section key={year} className="mt-[2.5em] first-of-type:mt-0">
          <h2 className="text-[0.85em] text-muted-foreground tabular-nums mb-[0.75em]">
            {year}
          </h2>
          <WorkIndex entries={entries} />
        </section>
      ))}
    </article>
  );
}
