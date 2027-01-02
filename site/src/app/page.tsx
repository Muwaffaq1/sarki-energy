import { Hero } from "@/components/home/Hero";
import { OurBusiness } from "@/components/home/OurBusiness";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Platforms } from "@/components/home/Platforms";
import { PartnerMarquee } from "@/components/partners/PartnerMarquee";
import { StoreShowcase } from "@/components/store/StoreShowcase";
import { CTABand } from "@/components/layout/CTABand";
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
// client's feedback: partners sit right under the hero, featured works is a slider, the store sits under it, and the app band closes the page.
export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <PartnerMarquee />
        <OurBusiness />
        <FeaturedWork />
        <StoreShowcase title={store.title} text={store.body} slugs={store.showcase} groups={store.categories} />
        <CTABand
          tone="brand"
          title={support.title}
          text={support.text}
          primary={support.primary}
          secondary={null}
        />
        <Platforms />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    </>
  );
}
