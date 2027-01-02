"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Trash } from "@/components/ui/icons";
import buttonStyles from "@/components/ui/Button.module.css";
import { formatNaira, getStoreProduct, type StoreProduct } from "@/content/store";
import { useCart } from "./CartProvider";
import styles from "./Cart.module.css";

type Line = { product: StoreProduct; qty: number };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string } | { kind: "requested"; reference: string };

/**
 * Cart and checkout. Priced items are paid with Paystack (the server initialises the payment and
 * redirects); items with "Price on request" go as an order request. A mixed cart is sent as a request.
 */
export function CartView() {
  const { lines, setQty, remove, clear } = useCart();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const items: Line[] = lines.flatMap((l) => {
    const product = getStoreProduct(l.slug);
    return product ? [{ product, qty: l.qty }] : [];
  });
  const allPriced = items.length > 0 && items.every((i) => i.product.price !== null);
  const total = items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.qty, 0);

  if (status.kind === "requested") {
    return (
      <div className={styles.done} role="status">
        <h2 className="heading-3">Order request sent.</h2>
        <p>Your reference is <strong>{status.reference}</strong>. We’ll call or email to confirm price, stock and delivery before you pay.</p>
        <Link href="/store" className={`${buttonStyles.button} ${buttonStyles.secondary} ${buttonStyles.md}`}>Back to the store</Link>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className={styles.empty}>
        <p>Your cart is empty.</p>
        <Link href="/store" className={`${buttonStyles.button} ${buttonStyles.accent} ${buttonStyles.lg}`}>Browse the store</Link>
      </div>
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: items.map((i) => ({ slug: i.product.slug, qty: i.qty })),
          customer: Object.fromEntries(["name", "email", "phone", "address"].map((k) => [k, String(form.get(k) ?? "")])),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return setStatus({ kind: "error", message: data.error ?? "We couldn’t send that just now." });
      if (data.authorizationUrl) {
        window.location.assign(data.authorizationUrl);
        return;
      }
      clear();
      setStatus({ kind: "requested", reference: data.reference });
    } catch {
      setStatus({ kind: "error", message: "We couldn’t reach the server. Check your connection and try again." });
    }
  }

  return (
    <div className={styles.layout}>
      <ul className={styles.lines} aria-label="Items in your cart">
        {items.map(({ product, qty }) => (
          <li key={product.slug} className={styles.line}>
            <span className={styles.thumb}><Image src={product.image.src} alt="" fill sizes="56px" /></span>
            <div className={styles.lineText}>
              <Link href={`/store/${product.slug}`} className={styles.lineName}>{product.name}</Link>
              <span className={styles.linePrice}>{product.price === null ? "Price on request" : formatNaira(product.price * qty)}</span>
            </div>
            <div className={styles.qty} role="group" aria-label={`Quantity of ${product.name}`}>
              <button type="button" onClick={() => setQty(product.slug, qty - 1)} aria-label="One fewer"><Minus size={16} aria-hidden="true" /></button>
              <span aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty(product.slug, qty + 1)} aria-label="One more"><Plus size={16} aria-hidden="true" /></button>
            </div>
            <button type="button" className={styles.remove} onClick={() => remove(product.slug)} aria-label={`Remove ${product.name}`}>
              <Trash size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      <form className={styles.checkout} onSubmit={submit}>
        <h2 className="heading-4">{allPriced ? "Checkout" : "Send your order"}</h2>
        {allPriced ? (
          <p className={styles.total}><span>Total</span><strong>{formatNaira(total)}</strong></p>
        ) : (
          <p className={styles.hint}>Some items are priced on request. Send the order and we confirm price, stock and delivery before you pay.</p>
        )}
        <label className={styles.field}>Full name<input name="name" required autoComplete="name" /></label>
        <label className={styles.field}>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label className={styles.field}>Phone<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
        <label className={styles.field}>Delivery address<textarea name="address" required rows={3} autoComplete="street-address" /></label>
        {status.kind === "error" ? <p className={styles.error} role="alert">{status.message}</p> : null}
        <button type="submit" className={`${buttonStyles.button} ${buttonStyles.accent} ${buttonStyles.lg} ${buttonStyles.block}`} disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : allPriced ? `Pay ${formatNaira(total)} with Paystack` : "Send order request"}
        </button>
      </form>
    </div>
  );
}
