import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./globals.css";
import type { Metadata } from "next";
import MegaMenuNav from "@/components/ui/MegaMenuNav";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kshetra.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kshetra Consulting | Data Design & Institutional Advisory",
    template: "%s | Kshetra Consulting",
  },
  description: "Kshetra connects institutional strategy, data engineering and governance to improve the decisions and services that matter.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kshetra Consulting",
    title: "Kshetra Consulting | Data Design & Institutional Advisory",
    description: "Connect institutional strategy, data engineering and governance to decisions and services that matter.",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "Kshetra Consulting",
    description: "Data design and institutional advisory for measurable service outcomes.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body className="font-sans antialiased">
        <a href="#main-content" className="sr-only z-50 bg-surface p-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MegaMenuNav />
        <main id="main-content">{children}</main>
        <footer className="border-t border-line bg-paper">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3 md:px-10">
            <div>
              <p className="font-serif text-2xl font-semibold text-ink">Kshetra</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-secondary">Data design and institutional advisory for organisations that deliver essential services.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">Explore</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-secondary">
                <a href="/practices/business-consulting" className="hover:text-indigo">Practices</a>
                <a href="/work" className="hover:text-indigo">Work</a>
                <a href="/insights" className="hover:text-indigo">Insights</a>
                <a href="/about" className="hover:text-indigo">About</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">Governance</p>
              <p className="mt-3 text-sm leading-6 text-secondary">We design for purpose limitation, accountable access and evidence-led oversight. Legal interpretation remains with the responsible institution and its counsel.</p>
            </div>
          </div>
          <div className="border-t border-line">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-10">
              <span>© {new Date().getFullYear()} Kshetra Consulting. Institutional advisory & data design.</span>
              <span>Illustrative examples are identified; no client outcomes are implied.</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
