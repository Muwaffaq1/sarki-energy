import Image from "next/image";
import Link from "next/link";
import { formatNaira, type StoreProduct } from "@/content/store";
import { AddToCart } from "./AddToCart";
import styles from "./Store.module.css";

/** Store card: product photo, then name, summary, price and Add to cart. */
export function ProductCard({ product, headingLevel = "h3" }: { product: StoreProduct; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className={styles.card}>
      <Link href={`/store/${product.slug}`} className={styles.cardMedia} tabIndex={-1} aria-hidden="true">
        <Image src={product.image.src} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" />
      </Link>
      <div className={styles.cardBody}>
        <p className={styles.group}>{product.group}</p>
        <H className={styles.name}>
          <Link href={`/store/${product.slug}`}>{product.name}</Link>
        </H>
        <p className={styles.summary}>{product.summary}</p>
        <p className={styles.price}>{product.price === null ? "Price on request" : formatNaira(product.price)}</p>
        <AddToCart slug={product.slug} name={product.name} block />
      </div>
    </article>
  );
}
