import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { CartView } from "@/components/store/CartView";

export const metadata: Metadata = {
  title: "Cart",
  alternates: { canonical: "/cart" },
  robots: { index: false },
};

export default function CartPage() {
  return (
    <PageShell>
      <section className="section" aria-labelledby="page-title">
        <div className="container">
          <Breadcrumbs items={[{ label: "Store", href: "/store" }]} current="Cart" />
          <h1 id="page-title" className="display-lg">Your cart</h1>
          <CartView />
        </div>
      </section>
    </PageShell>
  );
}
