import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { SearchBox } from "@/components/search/SearchBox";
import { SearchFromUrl } from "@/components/search/SearchFromUrl";
import { buildSearchIndex } from "@/lib/search-index";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default function SearchPage() {
  const index = buildSearchIndex();
  return (
    <PageShell>
      <section className="section" aria-labelledby="search-title">
        <div className="container">
          <Breadcrumbs current="Search" />
          <h1 id="search-title" className="heading-1" style={{ marginBottom: "var(--space-24)" }}>Search</h1>
          <Suspense fallback={<SearchBox index={index} initial="" />}>
            <SearchFromUrl index={index} />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}
