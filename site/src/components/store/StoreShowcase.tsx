import { ArrowRight } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { storeProducts, type Audience } from "@/content/store";
import { SoonTag } from "@/components/ui/SoonTag";
import { storeOpen } from "@/content/store-status";
import { ProductCard } from "./ProductCard";
import { StoreCategories } from "./StoreCategories";
import styles from "./StoreShowcase.module.css";

/** Store section on a white surface: heading, a link to the store and four products to add straight to the cart.
 *  Until the store opens: a coming soon label and four categories, with nothing to buy. */
export function StoreShowcase({
  title,
  text,
  audience,
  slugs,
  groups,
  id = "store",
}: {
  title: string;
  text: string;
  audience?: Audience;
  slugs?: string[];
  /** Categories to show until the store opens. */
  groups: string[];
  id?: string;
}) {
  const products = slugs
    ? slugs.flatMap((s) => storeProducts.filter((p) => p.slug === s))
    : storeProducts.filter((p) => !audience || p.audience === audience).slice(0, 4);
  const href = storeOpen && audience ? `/store?for=${audience}` : "/store";
  return (
    <section id={id} className={`section ${styles.section}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className={styles.head}>
          <div className={styles.titleWrap}>
            {storeOpen ? null : <SoonTag>Coming soon</SoonTag>}
            <h2 id={`${id}-title`} className={`heading-1 ${styles.title}`}>{title}</h2>
          </div>
          <p className={styles.text}>{text}</p>
          <Button href={href} variant="secondary" size="lg" iconRight={<ArrowRight size={20} aria-hidden="true" />}>{storeOpen ? "Visit the store" : "About the store"}</Button>
        </div>
        {storeOpen ? (
          <div className={styles.grid}>
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        ) : (
          <StoreCategories groups={groups} />
        )}
      </div>
    </section>
  );
}
