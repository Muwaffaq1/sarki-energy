import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { StoreComingSoon } from "@/components/store/StoreComingSoon";
import { FilteredStore, StoreView } from "@/components/store/StoreView";
import { storeOpen } from "@/content/store-status";

export const metadata: Metadata = {
  title: "Store",
  description: storeOpen ? "Solar kits, batteries, cooking gas, smart appliances and business energy equipment from Sarki Energy." : "The Sarki Energy store is coming soon: solar kits, batteries, cooking gas and appliances for homes and businesses.",
  alternates: { canonical: "/store" },
};

export default function StorePage() {
  if (!storeOpen) return <PageShell><StoreComingSoon /></PageShell>;
  return (
    <PageShell>
      <Suspense fallback={<StoreView active={null} />}>
        <FilteredStore />
      </Suspense>
    </PageShell>
  );
}
