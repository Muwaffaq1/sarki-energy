import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretRight, Check } from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/layout/PageShell";
import { AddToCart } from "@/components/store/AddToCart";
import { ProductCard } from "@/components/store/ProductCard";
import styles from "@/components/store/Store.module.css";
import { Icon } from "@/components/ui/Icon";
import { formatNaira, getStoreProduct, storeProducts } from "@/content/store";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return storeProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getStoreProduct((await params).slug);
  if (!product) return {};
  return { title: product.name, description: product.summary, alternates: { canonical: `/store/${product.slug}` } };
}

export default async function StoreProductPage({ params }: Params) {
  const product = getStoreProduct((await params).slug);
  if (!product) notFound();
  const related = storeProducts.filter((p) => p.audience === product.audience && p.slug !== product.slug).slice(0, 3);
  const audienceLabel = product.audience === "home" ? "For homes" : "For business";

  return (
    <PageShell>
      <section className="section" aria-labelledby="page-title">
        <div className={`container ${styles.detail}`}>
          <div className={styles.detailMedia}>
            <Icon name={product.icon} size={96} />
          </div>
          <div className={styles.detailText}>
            <nav aria-label="Breadcrumb">
              <ol className={styles.crumbs}>
                <li><Link href="/store">Store</Link><CaretRight size={12} aria-hidden="true" /></li>
                <li><Link href={`/store?for=${product.audience}`}>{audienceLabel}</Link><CaretRight size={12} aria-hidden="true" /></li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>
            <p className={styles.group}>{product.group}</p>
            <h1 id="page-title" className="heading-1">{product.name}</h1>
            <p className="body-lg" style={{ color: "var(--ink-muted)" }}>{product.summary}</p>
            <ul className={styles.specs}>
              {product.specs.map((s) => (
                <li key={s}><Check size={16} aria-hidden="true" />{s}</li>
              ))}
            </ul>
            <p className={styles.detailPrice}>
              {product.price === null ? "Price on request" : formatNaira(product.price)}
              {product.price !== null && product.unit ? <span> per {product.unit}</span> : null}
            </p>
            <p className={styles.note}>
              {product.price === null
                ? "Add it to your cart and send the order. We confirm price, stock and delivery before you pay."
                : "Pay securely online with Paystack, or send it as an order request."}
            </p>
            <div style={{ maxWidth: 320 }}>
              <AddToCart slug={product.slug} name={product.name} size="lg" block />
            </div>
          </div>
        </div>
      </section>
      {related.length ? (
        <section className="section section--subtle" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className={`heading-3 ${styles.groupTitle}`}>More {audienceLabel.toLowerCase()}</h2>
            <div className={styles.grid}>
              {related.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
