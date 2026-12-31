import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { CapabilityStatus, type Capability } from "./Status";
import styles from "./PageHero.module.css";

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  lead: string;
  actions?: ReactNode;
  image?: { src: string; alt: string };
  /** Page (white) or Inverse (black band, used on business line and service pages). */
  tone?: "page" | "inverse";
  breadcrumbs?: { label: string; href: string }[];
  /** The current page, shown last in the breadcrumbs. Defaults to the eyebrow, which then isn’t repeated. */
  current?: string;
  status?: Capability;
};

/**
 * Hero (Figma 19:337), Page and Inverse variants: breadcrumbs back to Home, and Available now / In development
 * status, display-xl title, lead, optional actions and an optional photo on the right.
 */
export function PageHero({ id, eyebrow, title, lead, actions, image, tone = "page", breadcrumbs, current, status }: Props) {
  const here = current ?? eyebrow;
  const inverse = tone === "inverse";
  return (
    <section id={id} className={`section ${styles.hero} ${inverse ? styles.inverse : ""}`} aria-labelledby="page-title">
      <div className={`container ${image ? styles.split : ""}`}>
        <div className={styles.text}>
          <Breadcrumbs items={breadcrumbs} current={here} />
          {status ? <CapabilityStatus status={status} tone={inverse ? "inverse" : "default"} /> : null}
          {eyebrow !== here ? <p className={`overline ${styles.eyebrow}`}>{eyebrow}</p> : null}
          <h1 id="page-title" className={styles.title}>{title}</h1>
          <p className={`body-lg ${styles.lead}`}>{lead}</p>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        {image ? (
          <div className={styles.media}>
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
