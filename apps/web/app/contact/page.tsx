import { site } from "@/lib/site";
import type { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Krondor Corp.",
};

export default function Contact() {
  const details = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Company", value: site.name },
    ...(site.phone
      ? [{ label: "Phone", value: site.phone, href: `tel:${site.phone}` }]
      : []),
    ...(site.address ? [{ label: "Address", value: site.address }] : []),
  ];

  return (
    <div className="py-16 grid gap-16 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-medium tracking-tight">Contact</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          For fractional CTO or consulting engagements, app projects, or support
          with one of our products.
        </p>
        <dl className="mt-10 space-y-5 text-sm">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-muted-foreground">{d.label}</dt>
              <dd className="mt-1 whitespace-pre-line">
                {d.href ? (
                  <a href={d.href} className="hover:opacity-70">
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h2 className="font-medium">Or leave your details</h2>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          We&apos;ll reach out to you.
        </p>
        <ContactForm />
      </div>
    </div>
  );
}
