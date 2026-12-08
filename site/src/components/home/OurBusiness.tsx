import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CapabilityStatus } from "@/components/ui/Status";
import { businessAreas, infrastructureStrip as infra } from "@/content/home";
import styles from "./OurBusiness.module.css";

/** Our business: three core lines as photo cards (arrow leads each description), then infrastructure and logistics in one strip. */
export function OurBusiness() {
  return (
    <section id="business" className="section brand" aria-labelledby="business-title">
      <div className="container">
        <SectionHeader id="business-title" title="Our business" />
        <ul className={styles.grid}>
          {businessAreas.map((area) => (
            <li key={area.title}>
              <Link href={area.href} className={styles.card}>
                <div className={styles.media}>
                  <Image src={area.image} alt="" fill sizes="(min-width: 768px) 400px, 100vw" />
                  <span className={styles.badge}><Icon name={area.icon} size={20} /></span>
                </div>
                <div className={styles.body}>
                  <h3 className="heading-4">{area.title}</h3>
                  <p className={styles.text}>
                    <ArrowRight size={16} aria-hidden="true" className={styles.arrow} />
                    <span>{area.text}</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.strip}>
          <Link href={infra.href} className={styles.stripMain}>
            <span className={styles.stripHead}>
              <span className="heading-5">{infra.title}</span>
              <CapabilityStatus status={infra.status} tone="inverse" />
            </span>
            <ul className={styles.chips} aria-label={`${infra.title} we are developing`}>
              {infra.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <ArrowRight size={20} aria-hidden="true" className={styles.stripArrow} />
          </Link>
          <Link href={infra.logistics.href} className={styles.stripSide}>
            <span className={styles.stripHead}>
              <span className="heading-5">{infra.logistics.title}</span>
              <CapabilityStatus status={infra.status} tone="inverse" />
            </span>
            <span className={styles.text}>
              <ArrowRight size={16} aria-hidden="true" className={styles.arrow} />
              <span>{infra.logistics.text}</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
