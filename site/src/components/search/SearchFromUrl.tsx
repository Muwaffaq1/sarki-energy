"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { SearchBox } from "./SearchBox";

/** The search box filled in from /search?q=…, read in the browser so the page can be built ahead of time. */
export function SearchFromUrl({ index }: Pick<ComponentProps<typeof SearchBox>, "index">) {
  return <SearchBox index={index} initial={useSearchParams().get("q") ?? ""} />;
}
