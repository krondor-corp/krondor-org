import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { H1 } from "../../components/prose";
import { Markdown } from "../_lib/markdown";
import { formatRange, getWork, getWorkEntry } from "../_lib/work";
import { Supersedes } from "../_lib/work-index";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWork().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getWorkEntry((await params).slug);
  if (!e) return {};
  return { title: e.name, description: e.blurb };
}

export default async function WorkPage({ params }: Props) {
  const e = getWorkEntry((await params).slug);
  if (!e) notFound();

  return (
    <article>
      <Link
        href="/work"
        className="text-[0.85em] text-muted-foreground hover:text-foreground"
      >
        &larr; Work
      </Link>

      <H1>
        <span className="block mt-[2em]">{e.name}</span>
      </H1>
      <p className="italic text-muted-foreground">
        {e.kind} &middot; {formatRange(e.start, e.end)}
      </p>
      <Supersedes e={e} />

      <div className="mt-[0.5em]">
        <Markdown>{e.body}</Markdown>
      </div>
    </article>
  );
}
