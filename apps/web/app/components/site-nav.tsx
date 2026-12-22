"use client";

import { cn } from "@repo/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="w-full pt-10 flex items-center justify-between gap-6">
      <Link href="/" aria-label="Home" className="text-foreground">
        <Logo className="w-6 h-6" />
      </Link>
      <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-[0.85em]">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "hover:text-foreground",
                  active
                    ? "text-foreground underline underline-offset-[0.3em] decoration-1"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
