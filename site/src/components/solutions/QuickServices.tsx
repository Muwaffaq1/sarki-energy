import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Icon } from "@/components/ui/Icon";
import { CapabilityStatus } from "@/components/ui/Status";
import type { QuickService } from "@/content/solutions";
import styles from "./QuickServices.module.css";

/** Quick service cards: icon, title with an arrow on the same line, then the description. The whole card is the link. */
export function QuickServices({ items }: { items: QuickService[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((s) => (
        <li key={s.title}>
          <Link href={s.href} className={styles.card}>
            <span className={styles.disc}><Icon name={s.icon} size={24} /></span>
            <span className={styles.titleRow}>
              <span className={styles.title}>{s.title}</span>
              {s.status === "in-development" ? <CapabilityStatus status={s.status} /> : null}
              <ArrowRight size={20} aria-hidden="true" className={styles.arrow} />
            </span>
            <span className={styles.text}>{s.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
