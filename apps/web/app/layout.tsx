import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { ClientProviders } from "@/providers/client-providers";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "./components/site-nav";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krondor.org"),
  title: {
    default: "Krondor Corp | Fractional CTO, Consulting & App Development",
    template: "%s | Krondor Corp",
  },
  description:
    "Krondor Corp provides fractional CTO and engineering consulting services, builds apps for clients, and develops its own software products and open source tools.",
  openGraph: {
    siteName: "Krondor Corp",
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
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('geney-theme') || 'dark';
                if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ClientProviders>
          <div className="flex flex-col min-h-screen max-w-5xl mx-auto px-6">
            <SiteNav />

            <main className="flex-grow mb-16">{children}</main>

            <footer className="mt-auto border-t border-border">
              <div className="py-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-sm text-muted-foreground">
                <p>
                  &copy; {currentYear} {site.name}
                </p>
                <div className="flex gap-6">
                  <a
                    href={`mailto:${site.email}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {site.email}
                  </a>
                  <Link
                    href="/privacy"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </ClientProviders>
      </body>
    </html>
  );
}
