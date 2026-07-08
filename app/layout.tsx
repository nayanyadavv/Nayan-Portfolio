import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Marketing Automation Specialist & AI Builder`,
    template: `%s — ${site.name}`,
  },
  description: site.tagline + " " + site.bio.slice(0, 120) + "…",
  keywords: [
    "Nayan Yadav",
    "AI automation",
    "marketing automation",
    "SaaS",
    "entrepreneur",
    "PropPilot",
    "NovaAutomations",
    "Next.js developer",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — AI Builder & Entrepreneur`,
    description: site.tagline,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — AI Builder & Entrepreneur`,
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  email: `mailto:${site.email}`,
  url: site.url,
  jobTitle: "Marketing Automation Specialist & AI Builder",
  description: site.tagline,
  knowsAbout: [
    "Marketing Automation",
    "AI Automation",
    "Product Strategy",
    "SaaS Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-ink font-sans text-white">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
