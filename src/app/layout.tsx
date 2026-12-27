import type { Metadata, Viewport } from "next";
import "./globals.css";

import { Mona_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ImagePreloader from "@/components/site/ImagePreloader";
import { pageMetadata } from "@/lib/seo";
import { jsonLd, siteConfig } from "@/lib/site";

// Variable en graisse et en chasse : étendue pour les titres, normale pour le texte
const monaSans = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...pageMetadata({ description: siteConfig.description, path: "/" }),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "architecture",
  formatDetection: { telephone: false, email: false, address: false },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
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

export const viewport: Viewport = {
  themeColor: "#eceae6",
  width: "device-width",
  initialScale: 1,
};

/* =========================================================
   DONNÉES STRUCTURÉES (schema.org)
   Aident Google à afficher la fiche du cabinet : adresse,
   téléphone, réseaux sociaux, zone d'intervention…
========================================================== */

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      description: siteConfig.description,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icons/icon-512.png`,
      image: `${siteConfig.url}/og-image.jpg`,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        addressCountry: siteConfig.address.countryCode,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.geo.latitude,
        longitude: siteConfig.geo.longitude,
      },
      areaServed: [
        { "@type": "Country", name: "Togo" },
        { "@type": "City", name: "Lomé" },
      ],
      knowsAbout: [
        "Architecture",
        "Design d'intérieur",
        "Visualisation 3D",
        "Suivi de chantier",
        "Urbanisme",
        "Permis de construire",
      ],
      sameAs: [siteConfig.socials.instagram, siteConfig.socials.tiktok],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "fr",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={monaSans.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Une seule ouverture par session : décidé avant le premier affichage */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=sessionStorage;if(s.getItem('gikora-loader-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('loader-seen');s.setItem('gikora-loader-seen','1')}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }}
        />
      </head>
      <body>
        <Loader />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        <ImagePreloader />
      </body>
    </html>
  );
}
