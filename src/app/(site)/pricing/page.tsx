import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import { PageHeading } from "../../../components/Blocks";
import { Layout } from "../../../components/Layout";
import { PackageCards } from "../../../components/PackageCards";
import { BookingButton } from "../../../components/BookingButton";
import { TreatmentPicker } from "../../../components/TreatmentPicker";
import { HYDROGEN, REFLEXOLOGY, SCREENING } from "../../../data/therapies";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing & Prepaid Packages",
  description:
    "Foot Care prices for foot reflexology, molecular hydrogen therapy and wellness screening, plus prepaid packages that add extra value to your balance.",
});

export default function Pricing() {
  return (
    <Layout>
      <PageHeading
        title="Pricing"
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        intro="Foot reflexology, molecular hydrogen therapy and wellness screening prices, plus prepaid packages."
      />

      <section className="tp-section">
        <div className="container">
          <div className="tp-intro">
            <h2>Reflexology pricing</h2>
            <p className="tp-lead">Foot reflexology on its own, or combined with back, arm, shoulder, hand, head and neck work.</p>
          </div>
          <TreatmentPicker treatments={REFLEXOLOGY} />
        </div>
      </section>

      <section className="tp-section">
        <div className="container">
          <div className="tp-intro">
            <span className="tp-eyebrow">Hydrogen menu</span>
            <h2>Molecular Hydrogen Therapy</h2>
            <p className="tp-lead">Hydrogen therapy on its own, or combined with foot reflexology.</p>
          </div>
          <TreatmentPicker treatments={HYDROGEN} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ws-card">
            <div className="ws-info">
              <span className="ws-eyebrow">Wellness menu</span>
              <h2>Intelligent Wellness Screening</h2>
              <p>A quick wellness screening per guest.</p>
            </div>
            <div className="ws-side">
              <span className="ws-price">{SCREENING.price}</span>
              <BookingButton className="ws-book">Book now</BookingButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt pkg-section">
        <div className="container">
          <div className="pkg-intro">
            <h2>Prepaid packages</h2>
            <p>Pay in advance and receive additional value on your balance.</p>
          </div>
          <PackageCards />
        </div>
      </section>
    </Layout>
  );
}
