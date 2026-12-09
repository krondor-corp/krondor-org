import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Krondor Corp collects and uses information.",
};

export default function Privacy() {
  return (
    <div className="py-12 max-w-2xl">
      <h1 className="text-3xl font-medium tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: November 24, 2026
      </p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground/90">
        <p>
          This policy describes how Krondor Corp (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) handles information collected through krondor.org.
          Our individual software products may publish their own privacy
          policies, which apply to those products.
        </p>
        <section className="space-y-2">
          <h2 className="text-base font-medium">Information we collect</h2>
          <p>
            When you submit the contact or newsletter form, we collect the name
            and email address you provide. If you email us, we receive the
            contents of your message and your email address.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-base font-medium">How we use it</h2>
          <p>
            We use this information to respond to inquiries and, if you
            subscribed, to send occasional updates. You can unsubscribe at any
            time using the link in any email. We do not sell your personal
            information.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-base font-medium">Service providers</h2>
          <p>
            Form submissions are stored with our customer-relationship and email
            provider, which processes them on our behalf. Our site is served by
            a hosting provider that may record standard request logs.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-base font-medium">Your choices</h2>
          <p>
            To access, correct, or delete the information we hold about you,
            email{" "}
            <a
              href={`mailto:${site.email}`}
              className="underline underline-offset-2"
            >
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
