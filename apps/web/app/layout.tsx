import { JetBrains_Mono, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "./components/site-nav";
import { ClientProviders } from "./providers";

// One typeface for everything ("text on paper"); mono only for code.
const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krondor.org"),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  openGraph: {
    siteName: site.name,
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Krondor Corp",
  url: "https://krondor.org",
  logo: "https://krondor.org/brand/logo-black.svg",
  email: site.email,
  founder: { "@type": "Person", name: "Alex Miller" },
  sameAs: [
    "https://github.com/krondor-corp",
    "https://www.linkedin.com/in/alex-miller-110953171/",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${baskerville.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="font-sans antialiased text-[16px] leading-[1.75]">
        <ClientProviders>
          <div className="flex flex-col min-h-screen mx-auto w-full max-w-[calc(60ch+3rem)] px-6">
            <SiteNav />

            <main className="flex-grow pt-12 pb-24">{children}</main>

            <footer className="mt-auto py-8 text-[0.8em] text-muted-foreground">
              &copy; {currentYear} {site.name} &middot;{" "}
              <a
                href={`mailto:${site.email}`}
                className="hover:text-foreground"
              >
                {site.email}
              </a>{" "}
              &middot;{" "}
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
            </footer>
          </div>
        </ClientProviders>
      </body>
    </html>
  );
}
