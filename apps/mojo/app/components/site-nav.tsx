import { site } from "@/lib/site";

const navItems = [
  { href: "#what", label: "What it does" },
  { href: "#how", label: "How it goes" },
  { href: "#setup", label: "Setup" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="w-full pt-10">
      <nav
        aria-label="Main"
        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <a
          href="#top"
          className="font-mono text-[0.95rem] font-semibold tracking-tight text-foreground"
        >
          <span aria-hidden="true" className="mr-1.5 text-brand">
            &#9632;
          </span>
          <span lang="el">{site.greek}</span>
          <span className="sr-only"> ({site.name})</span>
        </a>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.75rem] uppercase tracking-wide">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
