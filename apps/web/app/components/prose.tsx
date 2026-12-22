// Building blocks for the "text on paper" pages: one typeface, headings the
// same size as body text, underlined links in the accent color.
import Link from "next/link";

export const linkClass =
  "text-primary underline underline-offset-[0.2em] decoration-1 hover:decoration-2";

export function A({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const cls = `${linkClass} ${className ?? ""}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export function H1({ children }: { children: React.ReactNode }) {
  return <h1 className="text-[2em] leading-tight font-semibold">{children}</h1>;
}

export function H2({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <h2 id={id} className="mt-[2.5em] mb-[0.75em] font-semibold">
      {children}
    </h2>
  );
}
