"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingCart } from "@/components/ui/icons";
import buttonStyles from "@/components/ui/Button.module.css";
import { useCart } from "./CartProvider";
import styles from "./AddToCart.module.css";

/** Adds one item and confirms inline for a moment, with a live region for screen readers. */
export function AddToCart({ slug, name, size = "md", block }: { slug: string; name: string; size?: "md" | "lg"; block?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <>
      <button
        type="button"
        className={[buttonStyles.button, buttonStyles.accent, buttonStyles[size], block && buttonStyles.block].filter(Boolean).join(" ")}
        onClick={() => {
          add(slug);
          setAdded(true);
          window.clearTimeout(timer.current); // a second tap restarts the confirmation
          timer.current = window.setTimeout(() => setAdded(false), 1600);
        }}
      >
        {/* Both faces share one cell, so the button keeps its width while they cross-fade. */}
        <span className={styles.stack} data-added={added}>
          <span className={styles.face} aria-hidden={added}><ShoppingCart size={18} aria-hidden="true" />Add to cart</span>
          <span className={styles.face} aria-hidden={!added}><Check size={18} aria-hidden="true" />Added</span>
        </span>
      </button>
      <span className="visually-hidden" role="status">{added ? `${name} added to your cart` : ""}</span>
    </>
  );
}
