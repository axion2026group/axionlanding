import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE } from "@/content/site";

import "./globals.css";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin.woff2",
      weight: "500 600",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-italic-latin.woff2",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/manrope-latin.woff2",
      weight: "400 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const plexMono = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-mono-400-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono-500-latin.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const title = "Axion Group Limited — Applied AI, made practical";
const description =
  "Axion Group Limited is a Hong Kong-registered AI company helping ambitious teams turn artificial intelligence into practical strategy, automation, data systems and products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Axion Group Limited — Intelligence, made practical",
    description:
      "A new AI company in Hong Kong. We turn artificial intelligence into practical strategy, automation, data systems and products.",
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/assets/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Axion Group Limited — Intelligence, made practical.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axion Group Limited — Intelligence, made practical",
    description:
      "A new AI company in Hong Kong. We turn artificial intelligence into practical strategy, automation, data systems and products.",
    images: [
      {
        url: "/assets/img/og-image.jpg",
        alt: "Axion Group Limited — Intelligence, made practical.",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  legalName: SITE.name,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/assets/img/logo.svg`,
  foundingDate: "2026-12-04",
  description,
  email: `mailto:${SITE.email}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Unit 903, 9/F, Cameron Comm Centre, 458–468 Hennessy Road",
    addressLocality: "Causeway Bay",
    addressCountry: "HK",
  },
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "Hong Kong Company Number",
      value: "81878424",
    },
    {
      "@type": "PropertyValue",
      propertyID: "Hong Kong Business Registration Number",
      value: "81878424-000-12-26-6",
    },
  ],
  knowsAbout: [
    "Artificial intelligence",
    "AI strategy",
    "Intelligent automation",
    "Data and knowledge systems",
    "AI product development",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <script
            type="application/ld+json"
            // Structured data is generated from the same constants as the page.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
