import type { Metadata } from "next";
import Link from "next/link";
import { services } from "../components/services-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fractional CTO, engineering consulting, and app development from Krondor Corp.",
};

export default function Services() {
  return (
    <div className="py-16 space-y-20">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-medium tracking-tight">Services</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          For founders and small teams who need senior technical judgment and
          hands-on engineering, without a full-time executive hire.
        </p>
      </section>

      <ul className="divide-y divide-border border-y border-border">
        {services.map((service) => (
          <li
            key={service.title}
            className="py-10 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12"
          >
            <h2 className="text-2xl font-medium tracking-tight">
              {service.title}
            </h2>
            <div>
              <p className="text-muted-foreground leading-relaxed">
                {service.summary}
              </p>
              <ul className="mt-6 space-y-2 text-sm">
                {service.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className="inline-block text-sm border-b border-foreground pb-0.5 hover:opacity-70 transition-opacity"
      >
        Start a conversation &rarr;
      </Link>
    </div>
  );
}
