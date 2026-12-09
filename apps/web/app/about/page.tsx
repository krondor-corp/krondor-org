import { site } from "@/lib/site";
import type { Metadata } from "next";
import { SocialLinks } from "../components/social-links";

export const metadata: Metadata = {
  title: "About",
  description:
    "Krondor Corp is a technology consultancy founded by Alex Miller.",
};

const linkClass = "underline underline-offset-4 hover:text-foreground";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {children}
    </a>
  );
}

export default function About() {
  return (
    <div className="py-16 max-w-2xl space-y-20">
      <section>
        <h1 className="text-4xl font-medium tracking-tight">About</h1>
        <div className="mt-8 text-lg leading-relaxed text-muted-foreground space-y-6">
          <p>
            {site.name} is a technology consultancy. We provide fractional CTO
            and engineering consulting services, build apps for clients, and
            develop our own software, including{" "}
            <Ext href="https://geney.ai">Geney</Ext>,{" "}
            <Ext href="https://jax.krondor.org">JAX</Ext>, and a set of{" "}
            <Ext href="https://github.com/krondor-corp">open source tools</Ext>.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-sm text-muted-foreground">Founder</h2>
        <div className="mt-6 border-t border-border pt-8">
          <p className="text-xl font-medium tracking-tight">Alex Miller</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Founder &amp; Principal
          </p>
          <div className="mt-6 leading-relaxed text-muted-foreground space-y-4">
            <p>
              Alex is a serial founding engineer who builds at the intersection
              of AI, distributed systems, and platform architecture.
            </p>
            <p>
              Alex currently works full time as a founding engineer at{" "}
              <Ext href="https://getquotient.ai">Quotient</Ext>, building
              agentic marketing platforms, and takes on a limited number of
              engagements through {site.name}. Previous work includes a founding
              engineer role at Banyan Computer (decentralized storage),
              launching <Ext href="https://satgo.io">SatGo</Ext> and{" "}
              <Ext href="https://libertai.io">LibertAI</Ext>, and an EigenLayer
              bounty win at ETHDenver 2025 with JAX.
            </p>
          </div>
          <div className="mt-8">
            <SocialLinks className="flex gap-4" />
          </div>
        </div>
      </section>
    </div>
  );
}
