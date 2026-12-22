import { A } from "../../components/prose";
import type { WorkEntry } from "./work";

// Work entries as a book-style index: name, dot leader, kind; blurb underneath.
// Names link to the entry's page on this site.
export function WorkIndex({ entries }: { entries: WorkEntry[] }) {
  return (
    <ol className="space-y-[1em]">
      {entries.map((e) => (
        <li key={e.slug}>
          <div className="flex items-baseline gap-[0.5em]">
            <A href={`/work/${e.slug}`}>{e.name}</A>
            <span
              aria-hidden
              className="flex-1 border-b border-dotted border-muted-foreground/60 translate-y-[-0.25em]"
            />
            <span className="text-muted-foreground italic">{e.kind}</span>
          </div>
          <p className="text-muted-foreground text-[0.9em]">{e.blurb}</p>
          <Supersedes e={e} />
        </li>
      ))}
    </ol>
  );
}

export function Supersedes({ e }: { e: WorkEntry }) {
  if (!e.supersedes) return null;
  return (
    <p className="text-[0.8em] text-muted-foreground italic">
      Successor to{" "}
      <a
        href={e.supersedes.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-[0.2em] decoration-1"
      >
        {e.supersedes.name}
      </a>
      , now archived.
    </p>
  );
}
