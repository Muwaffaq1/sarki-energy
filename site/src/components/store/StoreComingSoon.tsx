import { ArrowRight } from "@/components/ui/icons";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SoonTag } from "@/components/ui/SoonTag";
import { contact } from "@/content/home";
import { audiences } from "@/content/store";
import { StoreCategories } from "./StoreCategories";
import styles from "./StoreComingSoon.module.css";

/** /store until it opens: what it will sell, and how to order today. */
export function StoreComingSoon() {
  return (
    <>
      <section className="section" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs current="Store" />
          <div className={styles.intro}>
            <SoonTag>Coming soon</SoonTag>
            <h1 id="page-title" className="display-lg">The Sarki Energy store is on its way.</h1>
            <p className={`body-lg ${styles.lead}`}>You’ll be able to order energy products for your home or business online. Need something before then? Ask us and we’ll confirm price, stock and delivery.</p>
            <div className={styles.actions}>
              <Button href="/quote" variant="primary" size="lg" iconRight={<ArrowRight size={20} aria-hidden="true" />}>Request a quote</Button>
              <Button href={contact.whatsappHref} variant="secondary" size="lg">Chat on WhatsApp</Button>
            </div>
          </div>
        </div>
      </section>
      {audiences.map((a, i) => (
        <section key={a.id} className={`section ${i % 2 === 0 ? "section--subtle" : ""}`} aria-labelledby={`soon-${a.id}`}>
          <div className="container">
            <h2 id={`soon-${a.id}`} className={`heading-2 ${styles.heading}`}>{a.label}</h2>
            <StoreCategories audience={a.id} />
          </div>
        </section>
      ))}
    </>
  );
}
