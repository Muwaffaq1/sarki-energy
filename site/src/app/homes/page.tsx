import type { Metadata } from "next";
import { CTABand } from "@/components/layout/CTABand";
import { PageShell } from "@/components/layout/PageShell";
import { QuickServices } from "@/components/solutions/QuickServices";
import { StoreShowcase } from "@/components/store/StoreShowcase";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { homesPage as page } from "@/content/solutions";

export const metadata: Metadata = {
  title: "For homes",
  description: page.lead,
  alternates: { canonical: "/homes" },
};

export default function HomesPage() {
  return (
    <PageShell>
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} image={page.image} actions={<Button href={page.action.href} variant="primary" size="lg">{page.action.label}</Button>} />
      <section id="services" className="section section--subtle" aria-labelledby="services-title">
        <div className="container">
          <SectionHeader id="services-title" title={page.servicesTitle} />
          <QuickServices items={page.services} />
        </div>
      </section>
      <StoreShowcase title="A store for your home." text="Solar kits, batteries, cooking gas and smart appliances." audience="home" groups={["Solar kits", "Batteries and power stations", "Cooking gas", "Smart appliances"]} />
      <CTABand tone="brand" title={page.cta.title} text={page.cta.text} primary={page.cta.primary} secondary={null} />
    </PageShell>
  );
}
