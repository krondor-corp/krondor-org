import { site } from "@/lib/site";
import type { Metadata } from "next";
import { A } from "../components/prose";
import { SocialLinks } from "../components/social-links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Krondor Corp.",
};

export default function Contact() {
  return (
    <article>
      <h1 className="sr-only">Contact</h1>
      <p>
        For inquiries, write to{" "}
        <A href={`mailto:${site.email}`}>{site.email}</A>.
      </p>
      <p className="mt-[1em]">
        Be sure to include what you&apos;re building and how you think I can
        help. I am currently available for fractional, consulting, and full-time
        engagements.
      </p>
      <SocialLinks className="mt-[2em] flex gap-5" />
    </article>
  );
}
