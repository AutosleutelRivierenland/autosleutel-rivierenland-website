import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./premium.css";
import "./home-services.css";
import "./logo-fix.css";
import "./header-tone.css";
import "./phone-hover.css";
import "./phone-button.css";
import "./hero-polish.css";
import "./service-images.css";
import "./mercedes-page.css";
import "./concept.css";
import "./mercedes-service-photo.css";
import "./tiel/tiel.css";
import "./region-home.css";
import "./region-home-copy.css";
import "./region-map-real.css";
import "./mobile-menu.css";
import "./reviews.css";
import "./scroll-polish.css";
import "./header-fit.css";
import "./local-areas.css";
import "./brand-pricing.css";
import "./premium-site-chrome.css";
import MobileMenu from "./mobile-menu";
import PhoneConversionTracking from "./phone-conversion-tracking";
import ServicePhotoOverrides from "./service-photo-overrides";
import ScrollReveal from "./scroll-reveal";
import { SiteHeader, SiteFooter } from "./site-chrome";

const siteUrl = "https://www.autosleutelrivierenland.nl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Autosleutel Rivierenland | Autosleutel bijmaken in Tiel",
    template: "%s | Autosleutel Rivierenland",
  },
  description:
    "Autosleutelservice vanuit Tiel. Autosleutel bijmaken, autosleutel kwijt, programmeren, sleutelbehuizing vervangen en auto schadevrij openen. Mobiele service in Tiel en Rivierenland.",
  applicationName: "Autosleutel Rivierenland",
  authors: [{ name: "Autosleutel Rivierenland" }],
  creator: "Autosleutel Rivierenland",
  publisher: "Autosleutel Rivierenland",
  category: "Automotive",
  alternates: { canonical: siteUrl },
  icons: {
    icon: [{ url: "/favicon-key.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon-key.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Autosleutel Rivierenland | Autosleutelservice Tiel",
    description:
      "Professionele autosleutelservice vanuit Tiel voor particulieren, garages en autobedrijven in Rivierenland.",
    url: siteUrl,
    siteName: "Autosleutel Rivierenland",
    locale: "nl_NL",
    type: "website",
    images: [`${siteUrl}/real-photos/IMG_0865(2).jpeg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteUrl + "/#website",
  name: "Autosleutel Rivierenland",
  url: siteUrl,
  publisher: { "@id": siteUrl + "/#business" },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Locksmith",
  "@id": `${siteUrl}/#business`,
  name: "Autosleutel Rivierenland",
  url: siteUrl,
  telephone: "+31648659279",
  email: "autosleutel.rivierenland@gmail.com",
  image: `${siteUrl}/real-photos/IMG_0865(2).jpeg`,
  logo: `${siteUrl}/logo.svg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Latensteinse Rondweg 2-109",
    addressLocality: "Tiel",
    addressRegion: "Gelderland",
    addressCountry: "NL",
  },
  areaServed: [
    "Tiel",
    "Rivierenland",
    "Culemborg",
    "Geldermalsen",
    "Buren",
    "Zaltbommel",
    "Leerdam",
    "Gorinchem",
    "Utrecht",
    "Nijmegen",
    "Arnhem",
    "Den Bosch",
  ],
  priceRange: "€€",
  description: "Autosleutelservice uitsluitend op afspraak. Maandag t/m donderdag 09:00–21:00, vrijdag uitsluitend telefonisch bereikbaar, zaterdag en zondag 09:00–21:00. Bel of WhatsApp vooraf; bezoekadres Latensteinse Rondweg 2-109, Tiel.",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "09:00", closes: "21:00" },
  ],
  sameAs: [
    "https://www.tiktok.com/@autosleutel_rivierenland",
    "https://www.facebook.com/people/Autosleutel-Rivierenland/pfbid02Wde94Zwd7919j3RobbTRN6Squn27JKy83oRBRaug5x6fWo2joP5VPYUQeCriVMhdl/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18630120382"
          strategy="beforeInteractive"
        />
        <Script id="google-tag-config" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18630120382');`}
        </Script>
      </head>
      <body>
        <SiteHeader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <MobileMenu />
        <PhoneConversionTracking />
        <ServicePhotoOverrides />
        <ScrollReveal />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
