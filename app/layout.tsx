import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { logoLabel, navLinks, site, siteUrl } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "../fonts/Anton-Regular.ttf",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

const mono = localFont({
  src: "../fonts/JetBrainsMono-Regular.ttf",
  variable: "--font-mono",
  weight: "400",
  display: "swap",
});

const url = siteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: site.brandName,
    template: `%s · ${site.brandName}`,
  },
  description: site.tagline,
  applicationName: site.brandName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url,
    siteName: site.brandName,
    title: site.brandName,
    description: site.tagline,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.brandName,
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e7eef1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.brandName,
    url,
    description: site.tagline,
  };

  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header logo={logoLabel()} links={navLinks()} />
        <main id="content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
