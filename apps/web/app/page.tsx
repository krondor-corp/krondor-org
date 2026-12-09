import { site } from "@/lib/site";
import Link from "next/link";
import { services } from "./components/services-data";

const products = [
  {
    name: "Geney",
    description: "Desktop app for designing DNA cloning workflows",
    href: "https://geney.ai",
  },
  {
    name: "JAX",
    description: "Local-first encrypted storage with peer-to-peer sync",
    href: "https://jax.krondor.org",
  },
  {
    name: "jig",
    description: "Orchestration for parallel AI coding agents",
    href: "https://jig.krondor.org",
  },
];

export default function Home() {
  return (
    <div className="py-16 sm:py-28 space-y-28">
      <section className="max-w-3xl">
        <h1 className="text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
          {site.name}.
          <span className="block text-muted-foreground">
            Technical leadership and software, built to ship.
          </span>
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground max-w-xl">
          {site.name} provides fractional CTO and engineering consulting
          services, builds apps for clients, and develops its own software
          products and open source tools.
        </p>
        <Link
          href="/contact"
          className="mt-10 inline-block text-sm border-b border-foreground pb-0.5 hover:opacity-70 transition-opacity"
        >
          Start a conversation &rarr;
        </Link>
      </section>

      <section>
        <h2 className="text-sm text-muted-foreground">Services</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {services.map((service) => (
            <li
              key={service.title}
              className="py-8 grid gap-2 sm:grid-cols-[1fr_2fr] sm:gap-12"
            >
              <h3 className="text-xl font-medium tracking-tight">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.summary}
              </p>
            </li>
          ))}
        </ul>
        <Link
          href="/services"
          className="mt-6 inline-block text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          More on services &rarr;
        </Link>
      </section>

      <section>
        <h2 className="text-sm text-muted-foreground">Products</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {products.map((product) => (
            <li key={product.name}>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-6 flex items-baseline justify-between gap-6"
              >
                <span className="text-xl font-medium tracking-tight">
                  {product.name}
                </span>
                <span className="text-sm text-muted-foreground text-right group-hover:text-foreground transition-colors">
                  {product.description} &rarr;
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Link
          href="/projects"
          className="mt-6 inline-block text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          All work &rarr;
        </Link>
      </section>
    </div>
  );
}
