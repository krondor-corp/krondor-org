import { site } from "@/lib/site";
import type { Metadata } from "next";
import { A } from "../components/prose";
import { SocialLinks } from "../components/social-links";

export const metadata: Metadata = {
  title: "About",
  description: "Krondor Corp is Alex Miller's independent tech consultancy.",
};

const list =
  "mt-[0.75em] list-disc pl-[1.25em] space-y-[0.25em] marker:text-muted-foreground";

export default function About() {
  return (
    <article>
      <h1 className="sr-only">About</h1>
      <p>
        {site.name} is an independent tech consultancy, owned and operated by
        myself. I am a serial founding engineer, these days building lots of
        agentic software and distributed systems. I work with startups and
        founders on their technical strategy, architecture, and engineering
        challenges. Here are some of the things I've done over the years:
      </p>
      <ul className="mt-[1.5em] list-disc pl-[1.25em] space-y-[0.4em] marker:text-muted-foreground">
        <li>
          <span className="text-muted-foreground tabular-nums">2025 – now</span>{" "}
          &middot; Since 2025 I've been operating as a Founding engineer at{" "}
          <A href="/work/quotient">Quotient</A>
        </li>
        <li>
          <span className="text-muted-foreground tabular-nums">
            2025 – 2026
          </span>{" "}
          &middot; during which time I Co-founded{" "}
          <A href="/work/geney">Geney</A> with a friend of mine.
        </li>
        <li>
          <span className="text-muted-foreground tabular-nums">2024 – now</span>{" "}
          &middot; In 2024 I founded {site.name},
        </li>
        <li>
          <span className="text-muted-foreground tabular-nums">
            2024 – 2025
          </span>{" "}
          &middot; through which I acted as a lead Bitcoin protocols engineer
          for <A href="/work/satrepublic">SatRepublic</A>
        </li>
        <li>
          <span className="text-muted-foreground tabular-nums">2024</span>{" "}
          &middot; and developed decentralized and private AI products for{" "}
          <A href="/work/libertai">LibertAI</A>
        </li>
        <li>
          <span className="text-muted-foreground tabular-nums">
            2022 – 2024
          </span>{" "}
          &middot; Before that I was a founding engineer at{" "}
          <A href="/work/banyan">Banyan Storage</A>,
        </li>
        <li>
          <span className="text-muted-foreground tabular-nums">
            2018 – 2022
          </span>{" "}
          &middot; which I joined right after graduating with a B.S. in Computer
          Science from <A href="/work/uc">University of Chicago</A>
        </li>
      </ul>
      <p className="mt-[2em] text-right font-semibold">&mdash; Alex</p>
      <SocialLinks className="mt-[2em] flex gap-5" />
    </article>
  );
}
