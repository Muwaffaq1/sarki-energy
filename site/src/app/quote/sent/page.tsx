import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteReference } from "@/components/quote/QuoteReference";
import { CheckCircle } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import styles from "./sent.module.css";

export const metadata: Metadata = { title: "Quote request sent", robots: { index: false } };

// Figma Templates → 25 Request a quote (sent 97:11814).
export default function QuoteSentPage() {
  const steps = [
    { n: "✓", title: "Request received", text: "Just now" },
    { n: "2", title: "We confirm price and delivery", text: "With availability and a delivery date." },
    { n: "3", title: "You decide", text: "No obligation until you accept the quote." },
  ];
  return (
    <>
      <main id="main" className={styles.main}>
        <div className={styles.card}>
          <CheckCircle size={48} className={styles.check} aria-hidden="true" />
          <Suspense fallback={null}><QuoteReference /></Suspense>
          <h1 className={styles.title}>Quote request sent.</h1>
          <p className={`body-lg ${styles.muted}`}>
            An engineer will reply with price, availability and a delivery date by WhatsApp or email.
          </p>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className={`${styles.num} ${i === 0 ? styles.done : ""}`}>{s.n}</span>
                <div>
                  <p className={styles.stepTitle}>{s.title}</p>
                  <p className={styles.muted}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.actions}>
            <Button href="/" variant="primary" size="lg">Back to home</Button>
            <Button href="/products" variant="secondary" size="lg">Explore products</Button>
          </div>
        </div>
      </main>
    </>
  );
}
