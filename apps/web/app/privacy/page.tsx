import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Krondor Corp collects and uses information.",
};

export default function Privacy() {
  return (
    <article>
      <h1 className="sr-only">Privacy Policy</h1>
      <p className="text-[0.85em] text-muted-foreground">
        Last updated: November 24, 2026
      </p>
      <div className="mt-[1.5em] space-y-[1.5em]">
        <p>
          This policy describes how Krondor Corp (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) handles information collected through krondor.org.
          Our individual software products may publish their own privacy
          policies, which apply to those products.
        </p>
        <section className="space-y-[0.5em]">
          <h2 className="font-semibold">Information we collect</h2>
          <p>
            When you sign up for our newsletter, we collect the email address
            you provide. If you email us, we receive the contents of your
            message and your email address.
          </p>
        </section>
        <section className="space-y-[0.5em]">
          <h2 className="font-semibold">How we use it</h2>
          <p>
            We use this information to respond to inquiries and, if you
            subscribed, to send occasional updates. You can unsubscribe at any
            time using the link in any email. We do not sell your personal
            information.
          </p>
        </section>
        <section className="space-y-[0.5em]">
          <h2 className="font-semibold">Service providers</h2>
          <p>
            Form submissions are stored with our customer-relationship and email
            provider, which processes them on our behalf. Our site is served by
            a hosting provider that may record standard request logs.
          </p>
        </section>
        <section className="space-y-[0.5em]">
          <h2 className="font-semibold">Your choices</h2>
          <p>
            To access, correct, or delete the information we hold about you,
            email{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-primary underline underline-offset-[0.2em] decoration-1"
            >
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
