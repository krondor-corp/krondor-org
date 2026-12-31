import { contactHref, site } from "@/lib/site";
import { buttonVariants, cn } from "@repo/ui";

export function ContactButton({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}
    >
      <a
        href={contactHref}
        className={buttonVariants({
          size: "lg",
          className: "px-6 font-mono text-[0.8rem] uppercase tracking-wide",
        })}
      >
        Work with us
      </a>
      <span className="font-mono text-[0.75rem] text-muted-foreground">
        or write to{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-foreground underline underline-offset-[0.25em] decoration-1 hover:decoration-2"
        >
          {site.email}
        </a>
      </span>
    </div>
  );
}
