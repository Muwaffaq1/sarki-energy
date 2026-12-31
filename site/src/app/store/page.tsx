import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { ProductCard } from "@/components/store/ProductCard";
import styles from "@/components/store/Store.module.css";
import { audiences, storeProducts, type Audience } from "@/content/store";

export const metadata: Metadata = {
  title: "Store",
  description: "Solar kits, batteries, cooking gas, smart appliances and business energy equipment from Sarki Energy.",
  alternates: { canonical: "/store" },
};

type Props = { searchParams: Promise<{ for?: string }> };

// Store index: All / For homes / For business, then products grouped by kind.
export default async function StorePage({ searchParams }: Props) {
  const param = (await searchParams).for;
  const active: Audience | null = param === "home" || param === "business" ? param : null;
  const products = active ? storeProducts.filter((p) => p.audience === active) : storeProducts;
  // Sections by audience; each card names its own kind (solar kits, cooking gas...).
  const sections = (active ? audiences.filter((a) => a.id === active) : audiences).map((a) => ({ ...a, items: products.filter((p) => p.audience === a.id) }));
  const tabs = [{ id: null, label: "All" }, ...audiences.map((a) => ({ id: a.id, label: a.label }))];

  return (
    <PageShell>
      <section className="section" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs current="Store" />
          <h1 id="page-title" className="display-lg">Store</h1>
          <p className="body-lg" style={{ marginTop: "var(--space-16)", maxWidth: "56ch", color: "var(--ink-muted)" }}>
            {active ? audiences.find((a) => a.id === active)!.lead : "Energy products for homes and businesses. Add what you need to your cart and we confirm price, stock and delivery."}
          </p>
          <nav aria-label="Store categories" style={{ marginTop: "var(--space-32)" }}>
            <div className={styles.tabs}>
              {tabs.map((t) => (
                <Link key={t.label} href={t.id ? `/store?for=${t.id}` : "/store"} scroll={false} className={styles.tab} aria-current={active === t.id ? "page" : undefined}>
                  {t.label}
                </Link>
              ))}
            </div>
          </nav>
          {/* [confirm] Remove once Sarki has confirmed the range and prices. */}
          <p className={styles.note}>Catalogue preview: products and prices are being confirmed.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Products">
        <div className="container">
          {sections.map((sec) => (
            <div key={sec.id} className={styles.groupBlock}>
              <h2 className={`heading-3 ${styles.groupTitle}`}>{sec.label}</h2>
              <div className={styles.grid}>
                {sec.items.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
