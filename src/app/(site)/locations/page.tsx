import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import { PageHeading } from "../../../components/Blocks";
import { Layout } from "../../../components/Layout";
import { JsonLd } from "../../../components/JsonLd";
import { LocationsList } from "../../../components/LocationsList";
import { branchesJsonLd } from "../../../lib/structured-data";

export const metadata: Metadata = pageMetadata({
  path: "/locations",
  title: "Tirupati, Guntur, Tadepalli & Bhimavaram Branches",
  description:
    "Find a Foot Care branch in Tirupati, Guntur, Tadepalli or Bhimavaram, Andhra Pradesh, with address, phone numbers and directions.",
});

export default function Locations() {
  return (
    <Layout>
      <JsonLd data={branchesJsonLd()} />
      <PageHeading title="Find a branch near you" crumbs={[{ label: "Home", href: "/" }, { label: "Locations" }]} />

      <section className="section">
        <div className="container">
          <LocationsList />
        </div>
      </section>
    </Layout>
  );
}
