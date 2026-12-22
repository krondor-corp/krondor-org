import ReactMarkdown from "react-markdown";
import { A, H2 } from "../../components/prose";

// Renders a work entry's markdown body in the site's paper style.
export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      components={{
        a: ({ href, children }) => <A href={href ?? "#"}>{children}</A>,
        h2: ({ children }) => <H2>{children}</H2>,
        h3: ({ children }) => (
          <h3 className="mt-[2em] mb-[0.5em] italic">{children}</h3>
        ),
        p: ({ children }) => <p className="mt-[1em]">{children}</p>,
        ul: ({ children }) => (
          <ul className="mt-[1em] list-disc pl-[1.25em] space-y-[0.4em] marker:text-muted-foreground">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="mt-[1em] list-decimal pl-[1.25em] space-y-[0.4em] marker:text-muted-foreground">
            {children}
          </ol>
        ),
        em: ({ children }) => (
          <em className="text-muted-foreground">{children}</em>
        ),
        code: ({ children }) => (
          <code className="font-mono text-[0.85em]">{children}</code>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
