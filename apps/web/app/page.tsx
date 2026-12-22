import { site } from "@/lib/site";
import { A } from "./components/prose";
import { SocialLinks } from "./components/social-links";

export default function Home() {
  return (
    <article className="flex flex-col justify-center min-h-[55vh]">
      <h1 className="text-[2.5em] leading-tight font-semibold">{site.name}</h1>
      <p className="mt-[1.25em] text-[1.125em]">
        Welcome to {site.name}, an independent tech consultancy by{" "}
        <A href="/about">Alex Miller</A>. I work with founders and small teams
        to help solve their <A href="/about">toughest engineering problems</A>.
        I also release <A href="/work">my own software</A> under the {site.name}{" "}
        brand.
      </p>
      <p className="mt-[1em] text-[1.125em]">
        Interested in working with me? Want to contribute to my{" "}
        <A href="https://github.com/krondor-corp">open source work</A>? Just
        want to chat? Reach out to{" "}
        <A href={`mailto:${site.email}`}>{site.email}</A> today.
      </p>
      <SocialLinks className="mt-[2em] flex gap-5" />
    </article>
  );
}
