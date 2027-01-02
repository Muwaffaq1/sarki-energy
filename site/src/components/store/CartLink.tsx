"use client";

import Link from "next/link";
import { ShoppingCart } from "@/components/ui/icons";
import { useCart } from "./CartProvider";
import styles from "./CartLink.module.css";

/** Header cart icon with a count badge. */
export function CartLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { count } = useCart();
  return (
    <Link href="/cart" className={`${className ?? ""} ${styles.link}`} aria-label={count ? `Cart, ${count} item${count === 1 ? "" : "s"}` : "Cart"} onClick={onClick}>
      <ShoppingCart size={20} aria-hidden="true" />
      {count ? <span key={count} className={styles.badge} aria-hidden="true">{count > 9 ? "9+" : count}</span> : null}
    </Link>
  );
}
