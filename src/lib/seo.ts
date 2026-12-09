import type { Metadata } from "next";

// The public address of the site. ASSUMPTION: taken from the website printed on the branch business card.
// Change it here (or set NEXT_PUBLIC_SITE_URL when building) if the live domain is different.
// If the domain changes, also update the two plain files app/robots.txt and app/sitemap.xml: they are static files
// (a generated sitemap cannot be used because static export and Cache Components need opposite settings for it).
// Firebase Hosting serves clean URLs with no trailing slash and no ".html", so every canonical URL below matches that.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thefootcare.in").replace(/\/+$/, "");
export const SITE_NAME = "Foot Care";
export const SITE_TAGLINE = "Feel Relaxed with Reflexology";

// Where the branches are. Used in page descriptions and in the structured data.
export const REGION = "Andhra Pradesh";

// 1200 x 630 JPG: the preview picture shown when a link is shared on WhatsApp, Facebook, X and similar apps.
export const OG_IMAGE = {
  url: "/images/og-share.jpg",
  width: 1200,
  height: 630,
  alt: "Foot Care: foot reflexology and molecular hydrogen therapy",
};

export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

type PageSeo = {
  /** Page title without the brand. The layout adds " | Foot Care". Keep it under about 50 characters. */
  title: string;
  /** About 120 to 155 characters. Shown under the title in search results. */
  description: string;
  /** The page's own path, for example "/pricing". "/" is the home page. */
  path: string;
  /** Set true for a page that must not appear in search results. */
  noIndex?: boolean;
};

// One place that builds the canonical link, Open Graph and Twitter tags, so every page is consistent.
export function pageMetadata({ title, description, path, noIndex = false }: PageSeo): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
