import type { Metadata, Viewport } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "../styles/base.css";
import "../styles/site.css";
import { JsonLd } from "../components/JsonLd";
import { OG_IMAGE, REGION, SITE_NAME, SITE_TAGLINE, SITE_URL, absoluteUrl } from "../lib/seo";

// Fonts are self-hosted by Next.js (no requests to Google at runtime) and exposed as CSS variables.
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

const DESCRIPTION = `Foot reflexology, molecular hydrogen therapy and wellness screening at Foot Care in Tirupati, Guntur, Tadepalli and Bhimavaram, ${REGION}. Book your session today.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `Foot Reflexology & Hydrogen Therapy in ${REGION} | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/",
    title: `${SITE_NAME}: Foot Reflexology & Molecular Hydrogen Therapy`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}: Foot Reflexology & Molecular Hydrogen Therapy`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/images/foot-care-logo.png",
    apple: "/images/foot-care-logo.png",
  },
};

// Describes the business to search engines. Only facts that are on the site are included.
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: "FOOT CARE",
    url: SITE_URL,
    logo: absoluteUrl("/images/foot-care-logo.png"),
    image: absoluteUrl(OG_IMAGE.url),
    slogan: SITE_TAGLINE,
    description: DESCRIPTION,
    areaServed: { "@type": "AdministrativeArea", name: REGION, containedInPlace: { "@type": "Country", name: "India" } },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-IN",
    publisher: { "@id": ORGANIZATION_ID },
  },
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2622",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${garamond.variable}`}>
      <body>
        <JsonLd data={siteJsonLd} />
        {children}
      </body>
    </html>
  );
}
