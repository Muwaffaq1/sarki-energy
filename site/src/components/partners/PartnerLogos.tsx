import Image from "next/image";
import { partners } from "@/content/partners";
import styles from "./PartnerLogos.module.css";

/** Partner logos in their own colours, on tiles that stay white in both themes because the logos need it. */
export function PartnerLogos() {
  return (
    <ul className={styles.grid}>
      {partners.map((p) => (
        <li key={p.name} className={styles.tile}>
          <Image src={p.logo} alt={p.name} width={p.width} height={p.height} sizes="200px" />
        </li>
      ))}
    </ul>
  );
}
