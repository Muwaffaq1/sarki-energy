import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { BusinessLineList } from "@/components/business/BusinessLineList";
import { CTABand } from "@/components/layout/CTABand";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { businessHero } from "@/content/business";

export const metadata: Metadata = {
  title: "Our business",
  description:
    "Sarki Energy's five business lines: oil and gas trading, power and renewables, engineering and EPC, energy infrastructure, and logistics and haulage.",
  alternates: { canonical: "/business" },
};

// Section order follows Figma Templates → 21 Our business (86:9492).
export default function BusinessPage() {
  return (
    <>
      <main id="main">
        <PageHero
          {...businessHero}
          actions={
            <Button href="/quote" variant="accent" size="lg" iconRight={<ArrowRight size={20} aria-hidden="true" />}>
              Request a quote
            </Button>
          }
        />
        <BusinessLineList />
        <CTABand
          title="Not sure which business you need?"
          text="Tell us the site and what it needs to run. An engineer replies with next steps."
        />
      </main>
    </>
  );
}
