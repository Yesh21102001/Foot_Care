import type { Metadata } from "next";
import { PageHeading } from "../../../components/Blocks";
import { Layout } from "../../../components/Layout";
import { PackageCards } from "../../../components/PackageCards";
import { BookingButton } from "../../../components/BookingButton";
import { TreatmentPicker } from "../../../components/TreatmentPicker";

// Reference prices: confirm with the client before launch.
const reflexology = [
  { name: "Foot Reflexology", duration: "45 minutes", price: "₹1,000" },
  { name: "Foot Reflexology", duration: "60 minutes", price: "₹1,300" },
  { name: "Foot Reflexology (45 min) + Back & Shoulder (15 min)", duration: "60 minutes", price: "₹1,300" },
  { name: "Foot Reflexology (45 min) + Back, Arm & Shoulder (30 min)", duration: "75 minutes", price: "₹1,600" },
  {
    name: "Foot Reflexology (45 min) + Back, Arm, Shoulder, Hand, Head & Neck (45 min)",
    duration: "90 minutes",
    price: "₹1,900",
  },
];

const hydrogen = [
  { name: "Molecular Hydrogen Therapy", duration: "45 minutes", price: "₹999" },
  { name: "Molecular Hydrogen Therapy", duration: "60 minutes", price: "₹1,299" },
  { name: "Foot Reflexology + Molecular Hydrogen Therapy", duration: "45 minutes", price: "₹2,000" },
  { name: "Foot Reflexology + Molecular Hydrogen Therapy", duration: "60 minutes", price: "₹2,500" },
];

export const metadata: Metadata = {
  title: "Pricing",
  description: "Foot Care treatments, durations and prices, plus prepaid packages with extra value.",
};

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
          <TreatmentPicker treatments={reflexology} />
        </div>
      </section>

      <section className="tp-section">
        <div className="container">
          <div className="tp-intro">
            <span className="tp-eyebrow">Hydrogen menu</span>
            <h2>Molecular Hydrogen Therapy</h2>
            <p className="tp-lead">Hydrogen therapy on its own, or combined with foot reflexology.</p>
          </div>
          <TreatmentPicker treatments={hydrogen} />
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
              <span className="ws-duration">5–10 minutes</span>
              <span className="ws-price">₹250</span>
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
