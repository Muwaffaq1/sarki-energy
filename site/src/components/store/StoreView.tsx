"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { audiences, storeProducts, type Audience } from "@/content/store";
import { ProductCard } from "./ProductCard";
import styles from "./Store.module.css";

/** Reads /store?for=home or ?for=business in the browser, so the page itself can be built ahead of time. */
export function FilteredStore() {
  const param = useSearchParams().get("for");
  return <StoreView active={param === "home" || param === "business" ? param : null} />;
}

/** All / For homes / For business, then products grouped by audience. */
export function StoreView({ active }: { active: Audience | null }) {
  const products = active ? storeProducts.filter((p) => p.audience === active) : storeProducts;
  // Sections by audience; each card names its own kind (solar kits, cooking gas...).
  const sections = (active ? audiences.filter((a) => a.id === active) : audiences).map((a) => ({ ...a, items: products.filter((p) => p.audience === a.id) }));
  const tabs = [{ id: null, label: "All" }, ...audiences.map((a) => ({ id: a.id, label: a.label }))];

  return (
    <>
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
    </>
  );
}
