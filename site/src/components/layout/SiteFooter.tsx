import Link from "next/link";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/ui/Logo";
import { contact, footer } from "@/content/home";
import styles from "./SiteFooter.module.css";

/**
 * Site footer on forest green (hybrid direction). Company details and contact on the left,
 * four link columns on the right, then the legal row.
 */
export function SiteFooter() {
  return (
    <footer className={`brand ${styles.footer}`}>
      <div className={`container ${styles.top}`}>
        <div className={styles.company}>
          <Link href="/" className={styles.home} aria-label="Sarki Energy home">
            <Logo tone="on-photo" size={40} />
          </Link>
          <address className={styles.details}>
            <span className={styles.legalName}>{footer.company.legalName}</span>
            <span className={styles.muted}>{footer.company.rc}</span>
            <span className={styles.row}><MapPin size={16} aria-hidden="true" />{footer.company.address}</span>
            <a className={styles.row} href={`mailto:${contact.email}`}><EnvelopeSimple size={16} aria-hidden="true" />{contact.email}</a>
            <a className={styles.row} href={contact.phoneHref}><Phone size={16} aria-hidden="true" />{contact.phone}</a>
          </address>
          <p className={styles.handle}>{footer.handle}</p>
        </div>

        <div className={styles.columns}>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className={styles.column}>
              <h2 className={styles.heading}>{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                      {link.soon ? <span className={styles.soon}>Soon</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="container">
        <div className={styles.legal}>
          <p>© 2026 {footer.company.legalName}. All rights reserved.</p>
          <ul>
            {footer.legal.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
