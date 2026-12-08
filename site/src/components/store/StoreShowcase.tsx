import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { storeProducts, type Audience } from "@/content/store";
import { ProductCard } from "./ProductCard";
import styles from "./StoreShowcase.module.css";

/** Store section on a white surface: heading, a link to the store and four products to add straight to the cart. */
export function StoreShowcase({
  title,
  text,
  audience,
  slugs,
  id = "store",
}: {
  title: string;
  text: string;
  audience?: Audience;
  slugs?: string[];
  id?: string;
}) {
  const products = slugs
    ? slugs.flatMap((s) => storeProducts.filter((p) => p.slug === s))
    : storeProducts.filter((p) => !audience || p.audience === audience).slice(0, 4);
  const href = audience ? `/store?for=${audience}` : "/store";
  return (
    <section id={id} className={`section ${styles.section}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <h2 id={`${id}-title`} className="heading-1">{title}</h2>
            <p className={styles.text}>{text}</p>
          </div>
          <Button href={href} variant="accent" size="lg" iconRight={<ArrowRight size={20} aria-hidden="true" />}>Visit the store</Button>
        </div>
        <div className={styles.grid}>
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </div>
    </section>
  );
}
