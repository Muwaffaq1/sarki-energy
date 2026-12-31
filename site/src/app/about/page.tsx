import type { Metadata } from "next";
import { AboutHero, CeoNote, Lifecycle, MissionVision, Values } from "@/components/about/AboutSections";
import { CTABand } from "@/components/layout/CTABand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sarki Energy designs, builds and runs energy systems as infrastructure: fuel and gas supply, solar and storage, and the engineering that connects them.",
  alternates: { canonical: "/about" },
};

// The CEO’s note replaced the leadership placeholders when Sarki sent its company profile (31 Dec 2026).
export default function AboutPage() {
  return (
    <>
      <main id="main">
        <AboutHero />
        <MissionVision />
        <CeoNote />
        <Values />
        <Lifecycle />
        <CTABand
          title="Energy is infrastructure. Infrastructure is progress."
          text="Tell us what you are building and where."
          primary={{ label: "Start a project", href: "/quote" }}
          secondary={null}
        />
      </main>
    </>
  );
}
