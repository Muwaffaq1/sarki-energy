import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/ui/icons";
import { CTABand } from "@/components/layout/CTABand";
import { ServiceCards } from "@/components/business/ServiceCards";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/ui/FaqSection";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Statements } from "@/components/ui/Statements";
import { businessLinePages, getBusinessLine } from "@/content/business-lines";
import { contact } from "@/content/home";

type Params = { params: Promise<{ line: string }> };

export function generateStaticParams() {
  return businessLinePages.map((l) => ({ line: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const line = getBusinessLine((await params).line);
  if (!line) return {};
  return { title: line.title, description: line.hero.lead, alternates: { canonical: `/business/${line.slug}` } };
}

/**
 * Business line page (Figma Templates → 22 Business line). Available lines show services and questions;
 * in-development lines add "Where it stands" (PRD §31). How we deliver and Why it matters were removed at Sarki's request.
 */
export default async function BusinessLinePage({ params }: Params) {
  const line = getBusinessLine((await params).line);
  if (!line) notFound();
  const available = line.status === "available";

  return (
    <>
      <main id="main">
        <PageHero
          tone="inverse"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Our business", href: "/business" },
          ]}
          current={line.title}
          status={available ? undefined : line.status}
          eyebrow={line.title}
          title={line.hero.title}
          lead={line.hero.lead}
          image={line.image}
          actions={
            <>
              <Button href={line.cta.primary.href} variant="accent" size="lg" iconRight={<ArrowRight size={20} aria-hidden="true" />}>
                {line.cta.primary.label}
              </Button>
              <Button href={contact.whatsappHref} variant="on-inverse" size="lg">Talk to us</Button>
            </>
          }
        />

        <section className="section" aria-labelledby="services-title">
          <div className="container">
            <SectionHeader id="services-title" eyebrow={available ? "What we do" : "What we’re building"} title={line.servicesTitle} />
            <ServiceCards items={line.services} />
          </div>
        </section>

        {line.today ? (
          <Statements
            label="Where it stands"
            items={[
              { label: "Today", text: line.today.now },
              { label: "Next", text: line.today.next },
            ]}
          />
        ) : null}

        <FaqSection title={available ? "Before you book." : "Good to know."} faqs={line.faqs} tone={available ? "subtle" : "default"} />

        <CTABand
          title={line.cta.title}
          text={line.cta.text}
          primary={line.cta.primary}
          secondary={{ label: "Talk to us", href: contact.whatsappHref }}
        />
      </main>
    </>
  );
}

