// @quotientjs/react's BlogRenderer drops `hardBreak` nodes, so posts written
// as one paragraph with blank lines (<br><br>) render as a wall of text.
// Split paragraphs at hard breaks so each run becomes its own paragraph.

type Node = { type: string; content?: Node[]; [key: string]: unknown };

function splitParagraph(p: Node): Node[] {
  const runs: Node[][] = [[]];
  for (const child of p.content ?? []) {
    if (child.type === "hardBreak") {
      if (runs[runs.length - 1].length > 0) runs.push([]);
    } else {
      runs[runs.length - 1].push(child);
    }
  }
  const nonEmpty = runs.filter((r) => r.length > 0);
  if (nonEmpty.length <= 1) return [{ ...p, content: nonEmpty[0] ?? [] }];
  return nonEmpty.map((content) => ({ ...p, content }));
}

export function fixHardBreaks<T>(doc: T): T {
  const walk = (node: Node): Node => {
    if (!node.content) return node;
    const content = node.content.flatMap((child) =>
      child.type === "paragraph" ? splitParagraph(child) : [walk(child)],
    );
    return { ...node, content };
  };
  if (!doc || typeof doc !== "object") return doc;
  return walk(doc as unknown as Node) as unknown as T;
}
