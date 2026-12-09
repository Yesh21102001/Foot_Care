import { BRANCHES, type Branch } from "../data/branches";
import { REGION, SITE_NAME, SITE_URL, absoluteUrl } from "./seo";

// Structured data (JSON-LD) builders. Search engines penalise markup that does not match the page,
// so only real details go in: placeholder values ("Add address here", a phone without a number) are always left out.
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const isPlaceholder = (value?: string) => !value || /^add .* here$/i.test(value.trim());

export function breadcrumbJsonLd(crumbs: { label: string; href?: string }[]) {
  // The last crumb is the current page, which has no link; its address is the page itself.
  const last = crumbs.length - 1;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href && index !== last ? { item: absoluteUrl(crumb.href) } : {}),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

// A service Foot Care offers. No prices are included on purpose, because the price list is still to be confirmed.
export function serviceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: BRANCHES.map((branch) => ({ "@type": "City", name: cityOf(branch) })),
  };
}

const cityOf = (branch: Branch) => branch.name.replace(/^FOOT CARE\s+/i, "");

// "Foot Care, 18-1-33, 2nd Floor, ..., Tirupati - 517501, Andhra Pradesh." -> street part, postcode, city.
function splitAddress(branch: Branch) {
  const city = cityOf(branch);
  const postalCode = branch.address.match(/\b\d{6}\b/)?.[0];
  const street = branch.address
    .replace(/^Foot Care,\s*/i, "")
    .replace(/\s*-\s*\d{6}/, "")
    .replace(new RegExp(`,?\s*${REGION}\.?`, "i"), "")
    .replace(/[\s,.]+$/, "")
    .replace(new RegExp(`,?\s*${city}$`, "i"), "")
    .replace(/[\s,.]+$/, "");
  return { city, postalCode, street };
}

// One entry per branch, built from the same list the Locations page shows, so the two can never disagree.
export function branchesJsonLd() {
  return BRANCHES.filter((branch) => !isPlaceholder(branch.address)).map((branch) => {
    const { city, postalCode, street } = splitAddress(branch);
    const phones = [branch.phone, branch.phone2].filter((value): value is string => !!value && /^\+?\d[\d\s]+$/.test(value));
    return {
      "@context": "https://schema.org",
      "@type": "HealthAndBeautyBusiness",
      "@id": `${absoluteUrl("/locations")}#${city.toLowerCase()}`,
      name: branch.name,
      url: absoluteUrl("/locations"),
      image: absoluteUrl("/images/og-share.jpg"),
      parentOrganization: { "@id": ORGANIZATION_ID, name: SITE_NAME },
      address: {
        "@type": "PostalAddress",
        streetAddress: street,
        addressLocality: city,
        addressRegion: branch.state,
        ...(postalCode ? { postalCode } : {}),
        addressCountry: "IN",
      },
      ...(phones.length ? { telephone: phones } : {}),
      ...(!isPlaceholder(branch.email) ? { email: branch.email } : {}),
      ...(branch.mapUrl ? { hasMap: branch.mapUrl } : {}),
    };
  });
}
