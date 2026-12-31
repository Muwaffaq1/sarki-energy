import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { businessAreas } from "@/content/home";
import styles from "./OurBusiness.module.css";

/** Our business: every line as a large photo with its name (and arrow on the same line) underneath. Two, then three. */
export function OurBusiness() {
  return (
    <section id="business" className="section" aria-labelledby="business-title">
      <div className="container">
        <SectionHeader id="business-title" title="Our business" />
        <ul className={styles.grid}>
          {businessAreas.map((area) => (
            <li key={area.href}>
              <Link href={area.href} className={styles.card}>
                <div className={styles.media} data-settle>
                  <Image src={area.image} alt="" fill sizes="(min-width: 768px) 620px, 100vw" />
                </div>
                <div className={styles.headRow}>
                  <h3 className={styles.name}>{area.title}</h3>
                  <ArrowRight size={24} weight="bold" aria-hidden="true" className={styles.arrow} />
                </div>
                <p className={styles.text}>{area.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
