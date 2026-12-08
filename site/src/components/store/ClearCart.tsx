"use client";

import { useEffect } from "react";
import { useCart } from "./CartProvider";

/** Empties the cart once a payment is confirmed (an external store, so this is an effect on it). */
export function ClearCart() {
  const { clear } = useCart();
  useEffect(() => clear(), [clear]);
  return null;
}
