import Image from "next/image";
import { storeProducts, type Audience } from "@/content/store";
import styles from "./StoreCategories.module.css";

/** What the store will sell, by category: a photo and a name. Nothing to buy or open yet, so these are not links. */
export function StoreCategories({ audience, groups, headingLevel: H = "h3" }: { audience?: Audience; groups?: string[]; headingLevel?: "h2" | "h3" }) {
  const all = storeProducts.filter((p, i) => storeProducts.findIndex((q) => q.group === p.group) === i);
  const shown = groups ? groups.flatMap((g) => all.filter((p) => p.group === g)) : all.filter((p) => !audience || p.audience === audience);
  return (
    <ul className={styles.grid}>
      {shown.map((p) => (
        <li key={p.group}>
          <div className={styles.media}>
            <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 300px, 50vw" />
          </div>
          <H className={styles.name}>{p.group}</H>
        </li>
      ))}
    </ul>
  );
}
