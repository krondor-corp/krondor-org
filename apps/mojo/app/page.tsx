import { site } from "@/lib/site";
import { ContactButton } from "./components/contact-button";
import { WorkFlow } from "./components/work-flow";

const features = [
  {
    label: "Runs",
    text: "Write an issue and an agent picks it up. Each run works in a box of its own, a Linux machine with your repo and tools, and ends by opening a pull request.",
  },
  {
    label: "Home",
    text: "Home is the one agent you talk to. It plans the work with you, writes the issues, starts the runs and reviews their pull requests.",
  },
  {
    label: "Files",
    text: "Files is the shared context: documents your agents read and write, so what one run learns, the next one can use.",
  },
  {
    label: "GitHub and Linear",
    text: `${site.name} works with the tools you already use. Issues can come from Linear, and the work lands as pull requests in your GitHub repos.`,
  },
];

const engagement = [
  {
    label: "A call",
    text: "We learn how your team works, and where agents would help most.",
  },
  {
    label: "Setup",
    text: `We set ${site.name} up for you: your repos, your Linear, and the boxes and tools your agents need.`,
  },
  {
    label: "A few weeks alongside you",
    text: "We work with your team on real issues and adjust as we go, until it runs without us.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-foreground">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <section id="top" aria-labelledby="hero-title" className="pt-8 sm:pt-16">
        <h1 id="hero-title" className="sr-only">
          {site.name}: {site.tagline}
        </h1>
        <div aria-hidden="true">
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span
              lang="el"
              className="text-[3.5em] leading-none font-semibold tracking-tight sm:text-[4.5em]"
            >
              {site.greek}
            </span>
            <span className="font-mono text-[1.1em] text-muted-foreground">
              ({site.pronounced})
            </span>
            <span className="font-mono text-[0.9em] italic text-muted-foreground">
              n.
            </span>
          </p>
          <p className="mt-4 border-l-2 border-brand pl-4 text-[1.25em] italic text-foreground/90">
            {site.gloss}
          </p>
        </div>
        <p className="mt-10 text-[1.6em] leading-[1.25] font-semibold tracking-tight">
          {site.tagline}.
        </p>
        <p className="mt-6 text-[1.125em] text-foreground/90">
          You write the issues. Agents pick them up, each working in a machine
          of its own, and come back with a pull request for you to review.
        </p>
        <p className="mt-4 text-[1.125em] text-foreground/90">
          We set {site.name} up for teams who want to work this way.
        </p>
        <ContactButton className="mt-8" />
      </section>

      <section id="what" aria-labelledby="what-title" className="mt-24">
        <SectionLabel>01</SectionLabel>
        <h2 id="what-title" className="mt-1 text-[1.5em] font-semibold">
          What it does
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f.label} className="border-t border-border pt-3">
              <h3 className="font-mono text-[0.8rem] font-semibold uppercase tracking-wide">
                {f.label}
              </h3>
              <p className="mt-2 text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" aria-labelledby="how-title" className="mt-24">
        <SectionLabel>02</SectionLabel>
        <h2 id="how-title" className="mt-1 text-[1.5em] font-semibold">
          How it goes
        </h2>
        <p className="mt-4">
          Every piece of work takes the same path, from an issue to a merged
          pull request, and you can see where it is at each step.
        </p>
        <WorkFlow />
      </section>

      <section id="setup" aria-labelledby="setup-title" className="mt-24">
        <SectionLabel>03</SectionLabel>
        <h2 id="setup-title" className="mt-1 text-[1.5em] font-semibold">
          We set it up for you
        </h2>
        <p className="mt-4">
          We run {site.name} for your team. We connect your repos and Linear,
          set up the machines your agents work in, and fit the agents and their
          skills to how your team already works.
        </p>
        <h3 className="mt-8 font-mono text-[0.8rem] font-semibold uppercase tracking-wide">
          A first engagement
        </h3>
        <ol className="mt-3 border-t border-border">
          {engagement.map((step, i) => (
            <li
              key={step.label}
              className="grid grid-cols-[2.5rem_1fr] border-b border-border py-3"
            >
              <span
                aria-hidden="true"
                className="font-mono text-[0.75rem] leading-[2.3] text-muted-foreground"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p>
                <strong className="font-semibold">{step.label}.</strong>{" "}
                <span className="text-muted-foreground">{step.text}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="mt-24">
        <SectionLabel>04</SectionLabel>
        <h2 id="contact-title" className="mt-1 text-[1.5em] font-semibold">
          Get in touch
        </h2>
        <p className="mt-4">
          Want {site.name} set up for your team? Write to us with a little about
          your team and what you work on, and we&apos;ll set up a call.
        </p>
        <ContactButton className="mt-6" />
      </section>
    </>
  );
}
