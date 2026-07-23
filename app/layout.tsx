import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { PageTransition } from "@/components/common/PageTransition";
import {
  PreferencesProvider,
  T,
} from "@/components/common/PreferencesProvider";
import { personalInfo, siteConfig } from "@/data/personal";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: personalInfo.shortName,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/images/model/real-05.webp",
        width: 862,
        height: 1825,
        alt: "Nguyễn Khánh Hưng — Developer and Model",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/model/real-05.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    alternateName: personalInfo.shortName,
    jobTitle: personalInfo.roles,
    email: `mailto:${personalInfo.email}`,
    telephone: personalInfo.phone,
    homeLocation: { "@type": "Country", name: personalInfo.location },
    sameAs: [personalInfo.instagram, personalInfo.tiktok],
    url: siteConfig.url,
  };

  return (
    <html
      lang="en"
      data-site-theme="dark"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body>
        <PreferencesProvider>
          <a className="skip-link" href="#main-content">
            <T text="Skip to content" />
          </a>
          <PageTransition>{children}</PageTransition>
        </PreferencesProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
