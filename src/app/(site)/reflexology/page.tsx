import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import { PageHeading } from "../../../components/Blocks";
import { ServiceOverview } from "../../../components/ServicePage";
import { Layout } from "../../../components/Layout";
import { JsonLd } from "../../../components/JsonLd";
import { serviceJsonLd } from "../../../lib/structured-data";
import { Photo } from "../../../components/Photo";

export const metadata: Metadata = pageMetadata({
  path: "/reflexology",
  title: "Foot Reflexology in Andhra Pradesh",
  description:
    "Foot reflexology at Foot Care: what it is, how a session works, what research says and common questions. Book in Tirupati, Guntur, Tadepalli or Bhimavaram.",
});

export default function Reflexology() {
  return (
    <Layout>
      <JsonLd data={serviceJsonLd({ name: "Foot Reflexology", description: "Foot reflexology: a complementary wellness practice in which a therapist applies pressure to specific areas of the feet.", path: "/reflexology" })} />
      <PageHeading
        title="Foot Reflexology"
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Services", href: "/our-services" }, { label: "Reflexology" }]}
      />

      <ServiceOverview title="Foot Reflexology" image="/images/reflexology-room.webp" heading="What is foot reflexology?">
        <p>
          Foot reflexology is a complementary wellness practice in which a practitioner applies pressure to specific
          areas of the feet.
        </p>
        <p>
          Reflexology has roots in traditional practices from several cultures. In a session, the reflexologist uses
          their thumbs and fingers to press on points and areas of the feet. Many guests describe the experience as
          calming and deeply relaxing.
        </p>
      </ServiceOverview>

      {/* 02 — Reflexology charts (light section): feet and hands */}
      <section className="rx-section rx-charts">
        <div className="container">
          <div className="rx-charts-head">
            <h2 className="rx-h2">Traditional reflexology <em>charts</em></h2>
            <p className="rx-lead">
              The charts show the zones of the feet and the hands as they are described in traditional reflexology. These are
              traditional associations, not proven anatomical connections.
            </p>
          </div>
          <div className="rx-charts-grid">
            <figure className="rx-chart-card">
              <Photo
                sizes="(max-width: 900px) 100vw, 560px"
                src="/images/reflexology-chart-feet.webp"
                alt="Foot reflexology chart: the soles of the right and left foot with the traditional reflexology zones labelled"
              />
              <figcaption>Foot chart</figcaption>
            </figure>
            <figure className="rx-chart-card">
              <Photo
                sizes="(max-width: 900px) 100vw, 560px"
                src="/images/reflexology-chart-hands.webp"
                alt="Hand reflexology chart: the palms of the right and left hand with the traditional reflexology zones labelled"
              />
              <figcaption>Hand chart</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 03 — Session */}
      <section className="rx-section">
        <div className="container rx-split">
          <div>
            <span className="rx-kicker">02 — The Session</span>
            <h2 className="rx-h2">How a session <em>works</em></h2>
          </div>
          <div>
            <p className="rx-lead">
              Your reflexologist uses steady, gentle pressure with the thumbs, fingers and hands. Pressure is adjusted to
              your comfort at every stage, and you can ask for lighter or firmer work at any time.
            </p>
            <div className="rx-note">
              <span className="rx-note-label">Session flow</span>
              <p>The exact steps of a FOOT CARE session will be added once the process is confirmed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Research */}
      <section className="rx-section rx-tint">
        <div className="container">
          <div className="rx-center">
            <span className="rx-kicker">03 — Evidence</span>
            <h2 className="rx-h2">What research <em>says</em></h2>
          </div>
          <div className="rx-research">
            <p className="rx-lead">
              Research on reflexology is mixed. Some studies report relaxation, reduced anxiety and better sleep after
              sessions. Studies have not proven that pressure on a foot point treats a specific organ. A summary of
              published studies, with study names, dates and links, will be added after review.
            </p>
            <div className="rx-quote">
              <span className="rx-quote-label">What guests may appreciate</span>
              <p>Relaxation, time to unwind and a soothing, foot-focused experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Evidence notice */}
      <section className="rx-section rx-section-tight">
        <div className="container">
          <div className="rx-evidence">
            Do not state that reflexology diagnoses, treats or cures disease, or that pressure on a foot point has been
            scientifically proven to treat the corresponding organ. Clearly distinguish traditional theory from
            established medical evidence.
          </div>
        </div>
      </section>
    </Layout>
  );
}
