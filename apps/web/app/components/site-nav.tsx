"use client";

import { cn } from "@repo/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="w-full py-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4 sm:gap-0">
        <Link
          href="/"
          className="text-foreground hover:opacity-80 transition-opacity"
        >
          <Logo className="w-7 h-7" />
        </Link>
        <ul className="flex items-center gap-4 sm:gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "text-sm transition-colors hover:text-primary",
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className={cn(
                "text-sm transition-colors hover:text-primary",
                pathname === "/contact"
                  ? "text-primary"
                  : "text-muted-foreground",
              )}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
