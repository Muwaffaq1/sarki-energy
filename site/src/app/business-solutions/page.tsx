import type { Metadata } from "next";
import { CTABand } from "@/components/layout/CTABand";
import { PageShell } from "@/components/layout/PageShell";
import { QuickServices } from "@/components/solutions/QuickServices";
import { StoreShowcase } from "@/components/store/StoreShowcase";
import { LinkTile } from "@/components/ui/LinkTile";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { industries } from "@/content/home";
import { businessPage as page } from "@/content/solutions";

export const metadata: Metadata = {
  title: "For business",
  description: page.lead,
  alternates: { canonical: "/business-solutions" },
};

export default function BusinessSolutionsPage() {
  return (
    <PageShell>
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} image={page.image} actions={<Button href={page.action.href} variant="primary" size="lg">{page.action.label}</Button>} />
      <section id="services" className="section section--subtle" aria-labelledby="services-title">
        <div className="container">
          <SectionHeader id="services-title" title={page.servicesTitle} />
          <QuickServices items={page.services} />
        </div>
      </section>
      <section className="section" aria-labelledby="industries-title">
        <div className="container">
          <SectionHeader id="industries-title" title={page.industriesTitle} />
          <ul style={{ display: "grid", gap: "var(--space-16)", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
            {industries.filter((i) => i.href !== "/industries/residential").map((i) => (
              <li key={i.href}><LinkTile {...i} /></li>
            ))}
          </ul>
        </div>
      </section>
      <StoreShowcase id="business-store" title="Equipment for your site." text="Commercial solar, storage, lighting, bulk gas and EV charging." audience="business" groups={["Commercial solar", "Energy storage", "Lighting", "Bulk supply"]} />
      <CTABand tone="brand" title={page.cta.title} text={page.cta.text} primary={page.cta.primary} secondary={null} />
    </PageShell>
  );
}
