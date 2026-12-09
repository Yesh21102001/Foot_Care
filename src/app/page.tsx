import type { Metadata } from "next";
import { Layout } from "../components/Layout";
import { pageMetadata } from "../lib/seo";
import { HomeHero } from "../components/HomeHero";
import { WhoWeAre } from "../components/WhoWeAre";
import { HomeServices } from "../components/HomeServices";
import { HomeBeyond } from "../components/HomeBeyond";
import { HomeHydrogen } from "../components/HomeHydrogen";
import { HomeBenefits } from "../components/HomeBenefits";
import { HomeHowItWorks } from "../components/HomeHowItWorks";
import { HomePackages } from "../components/HomePackages";
import { HomeTestimonials } from "../components/HomeTestimonials";
import { Preloader } from "../components/Preloader";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Foot Care: Foot Reflexology & Hydrogen Therapy, Andhra Pradesh",
  description:
    "Foot reflexology, molecular hydrogen therapy and wellness screening in Tirupati, Guntur, Tadepalli and Bhimavaram. Book your Foot Care session today.",
});

export default function Home() {
  return (
    <>
      {/* Outside the page frame, so it covers the header too and is not affected by the page fade-in. */}
      <Preloader />
      <Layout>
      <HomeHero />
      <WhoWeAre />
      <HomeServices />
      <HomeBeyond />
      <HomeHydrogen />
      <HomeBenefits />
      <HomeHowItWorks />
      <HomePackages />
      <HomeTestimonials />
      </Layout>
    </>
  );
}
