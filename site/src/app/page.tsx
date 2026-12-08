import { Hero } from "@/components/home/Hero";
import { OurBusiness } from "@/components/home/OurBusiness";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Platforms } from "@/components/home/Platforms";
import { StoreShowcase } from "@/components/store/StoreShowcase";
import { CTABand } from "@/components/layout/CTABand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { contact, store, support } from "@/content/home";
import { site } from "@/content/site";

// Structured data so search engines can show the company's name, logo and contact details.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: contact.email,
  telephone: "+234 814 736 3336",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9, Zaria Street",
    addressLocality: "Abuja",
    postalCode: "900247",
    addressCountry: "NG",
  },
};

// Copy follows https://sarkii.netlify.app/ (client direction, 24 Nov 2026), trimmed and reordered after the
// client's December feedback: the store moves up, featured works becomes a slider, the app band shrinks.
export default function HomePage() {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main">
        <Hero />
        <OurBusiness />
        <StoreShowcase title={store.title} text={store.body} slugs={store.showcase} />
        <FeaturedWork />
        <Platforms />
        <CTABand
          tone="brand"
          title={support.title}
          text={support.text}
          primary={support.primary}
          secondary={null}
        />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    </>
  );
}
