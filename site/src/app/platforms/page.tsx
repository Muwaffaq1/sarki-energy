import type { Metadata } from "next";
import { CTABand } from "@/components/layout/CTABand";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CapabilityStatus } from "@/components/ui/Status";
import { copower, planning, platformsHero } from "@/content/platforms";
import styles from "./platforms.module.css";

export const metadata: Metadata = {
  title: "Platforms",
  description: "CoPower Network community ownership models, and the planning tools Sarki Energy is building: bearings.ng and energybase.ng.",
  alternates: { canonical: "/platforms" },
};

// Content from Sarki's company profile (31 Dec 2026).
export default function PlatformsPage() {
  return (
    <PageShell>
      <PageHero {...platformsHero} />
      <section id="copower" className="section section--subtle" aria-labelledby="copower-title">
        <div className="container">
          <SectionHeader id="copower-title" eyebrow="CoPower Network" title={copower.title} lead={copower.lead} />
          <ul className={styles.models}>
            {copower.models.map((m) => (
              <li key={m.name} className={styles.card}>
                <div>
                  <h3 className="heading-4">{m.name}</h3>
                  <p className={styles.muted}>{m.line}</p>
                </div>
                <dl className={styles.facts}>
                  <div><dt>Upfront cost</dt><dd>{m.upfront}</dd></div>
                  <div><dt>Who owns it</dt><dd>{m.owner}</dd></div>
                </dl>
                <ul className={styles.points}>
                  {m.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="sharing-title">
        <div className={`container ${styles.split}`}>
          <div>
            <SectionHeader id="sharing-title" title={copower.sharing.title} />
            <p className={styles.sharingText}>{copower.sharing.text}</p>
          </div>
          <div>
            <ul className={styles.shares}>
              {copower.sharing.shares.map((s) => (
                <li key={s.name}>
                  <p className={styles.shareRow}><span>{s.name}, {s.capacity}</span><span className={styles.percent}>{s.share}%</span></p>
                  <span className={styles.bar} aria-hidden="true"><span style={{ width: `${s.share}%` }} /></span>
                </li>
              ))}
            </ul>
            <p className={styles.muted}>{copower.sharing.note}</p>
          </div>
        </div>
      </section>
      <section id="planning" className="section section--subtle" aria-labelledby="planning-title">
        <div className="container">
          <SectionHeader id="planning-title" eyebrow="Planning tools" title={planning.title} />
          <ul className={styles.tools}>
            {planning.tools.map((t) => (
              <li key={t.name} className={styles.card}>
                <CapabilityStatus status="in-development" />
                <h3 className={styles.toolName}>{t.name}</h3>
                <p className={styles.muted}>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTABand title="Want to see one working?" text="Ask for a demo, or tell us about the community or site you’re planning for." primary={{ label: "Book a demo", href: "/contact" }} />
    </PageShell>
  );
}
