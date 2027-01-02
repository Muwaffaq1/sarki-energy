"use client";

import { useSearchParams } from "next/navigation";

/** The request number from /quote/sent?ref=SE-0000-0000, shown only when it looks like one of ours. */
export function QuoteReference() {
  const ref = useSearchParams().get("ref");
  if (!ref || !/^SE-\d{4}-\d{4}$/.test(ref)) return null;
  return <p className="overline" style={{ color: "var(--ink-muted)" }}>Request {ref}</p>;
}
