import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import styles from "./Breadcrumbs.module.css";

const HOME = { label: "Home", href: "/" };

/** The way back, on every inner page: Home, then any parent pages, then where you are. */
export function Breadcrumbs({ items = [], current }: { items?: { label: string; href: string }[]; current: string }) {
  const trail = items[0]?.href === "/" ? items : [HOME, ...items];
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.crumbs}>
        {trail.map((c) => (
          <li key={c.href}>
            <Link href={c.href}>{c.label}</Link>
            <CaretRight size={12} aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page" className={styles.current}>{current}</li>
      </ol>
    </nav>
  );
}
