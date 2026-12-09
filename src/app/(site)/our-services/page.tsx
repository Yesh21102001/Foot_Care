import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import { PageHeading } from "../../../components/Blocks";
import { HomeServices } from "../../../components/HomeServices";
import { Layout } from "../../../components/Layout";

export const metadata: Metadata = pageMetadata({
  path: "/our-services",
  title: "Our Services – Reflexology & Hydrogen Therapy",
  description:
    "Explore Foot Care services: foot reflexology, molecular hydrogen therapy and the Intelligent Wellness Experience. Book at your nearest branch.",
});

export default function OurServices() {
  return (
    <Layout>
      <PageHeading title="Our Services" crumbs={[{ label: "Home", href: "/" }, { label: "Our Services" }]} hideTitle />

      <HomeServices showLabel={false} />
    </Layout>
  );
}
