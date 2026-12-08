"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "@phosphor-icons/react";
import buttonStyles from "@/components/ui/Button.module.css";
import { useCart } from "./CartProvider";

/** Adds one item and confirms inline for a moment, with a live region for screen readers. */
export function AddToCart({ slug, name, size = "md", block }: { slug: string; name: string; size?: "md" | "lg"; block?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <>
      <button
        type="button"
        className={[buttonStyles.button, buttonStyles.accent, buttonStyles[size], block && buttonStyles.block].filter(Boolean).join(" ")}
        onClick={() => {
          add(slug);
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1600);
        }}
      >
        {added ? <Check size={18} aria-hidden="true" /> : <ShoppingBag size={18} aria-hidden="true" />}
        <span>{added ? "Added" : "Add to cart"}</span>
      </button>
      <span className="visually-hidden" role="status">{added ? `${name} added to your cart` : ""}</span>
    </>
  );
}
