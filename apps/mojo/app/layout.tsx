import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { SiteNav } from "./components/site-nav";

// Inter for everything; JetBrains Mono for labels and the diagram.
// next/font serves both from this app and sizes the fallback to match,
// so text doesn't shift when they load.
const inter = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "greek"],
  variable: "--font-mono",
});

const title = `${site.name}: ${site.tagline.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "hsl(34 80% 93%)" },
    { media: "(prefers-color-scheme: dark)", color: "hsl(34 15% 9%)" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased text-[16px] leading-[1.75]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-primary focus:px-3 focus:py-1 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <div className="flex flex-col min-h-screen mx-auto w-full max-w-[calc(64ch+3rem)] px-6">
          <SiteNav />

          <main id="main" className="flex-grow pt-12 pb-24">
            {children}
          </main>

          <footer className="mt-auto border-t border-border py-8 font-mono text-[0.75rem] text-muted-foreground">
            &copy; {currentYear}{" "}
            <a
              href={site.company.url}
              className="underline underline-offset-[0.25em] decoration-1 hover:text-foreground"
            >
              {site.company.name}
            </a>{" "}
            &middot;{" "}
            <a href={`mailto:${site.email}`} className="hover:text-foreground">
              {site.email}
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
