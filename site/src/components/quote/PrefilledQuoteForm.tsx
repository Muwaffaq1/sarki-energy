"use client";

import { useSearchParams } from "next/navigation";
import { prefillFromParams } from "@/content/quote";
import { QuoteForm } from "./QuoteForm";

/** The quote form filled in from links such as /quote?service=fuel, read in the browser so the page can be built ahead. */
export function PrefilledQuoteForm() {
  const prefill = prefillFromParams(Object.fromEntries(useSearchParams()));
  return <QuoteForm initialService={prefill.service} initialDetails={prefill.details} />;
}
