"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

/** Cart lines are slug + quantity only. Names and prices are looked up from the catalogue, never stored. */
export type CartLine = { slug: string; qty: number };

type Cart = {
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const KEY = "sarki-cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();

// localStorage is the store; the parsed value is cached per raw string so snapshots stay stable.
let cachedRaw: string | null = null;
let cachedLines: CartLine[] = EMPTY;

function getSnapshot(): CartLine[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw === cachedRaw) return cachedLines;
  cachedRaw = raw;
  try {
    const parsed = JSON.parse(raw ?? "[]");
    cachedLines = Array.isArray(parsed)
      ? parsed.filter((l) => typeof l?.slug === "string" && Number.isInteger(l?.qty) && l.qty > 0)
      : EMPTY;
  } catch {
    cachedLines = EMPTY;
  }
  return cachedLines;
}

function write(next: CartLine[]) {
  try {
    if (next.length) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const add = useCallback((slug: string, qty = 1) => {
    const cur = getSnapshot();
    const found = cur.find((l) => l.slug === slug);
    write(found ? cur.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) : [...cur, { slug, qty }]);
  }, []);
  const setQty = useCallback((slug: string, qty: number) => {
    const cur = getSnapshot();
    write(qty <= 0 ? cur.filter((l) => l.slug !== slug) : cur.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, qty) } : l)));
  }, []);
  const remove = useCallback((slug: string) => write(getSnapshot().filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => write(EMPTY), []);

  const value = useMemo(
    () => ({ lines, count: lines.reduce((n, l) => n + l.qty, 0), add, setQty, remove, clear }),
    [lines, add, setQty, remove, clear],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
