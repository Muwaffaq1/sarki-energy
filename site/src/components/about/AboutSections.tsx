import Image from "next/image";
import { BenefitGrid } from "@/components/ui/BenefitGrid";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Statements } from "@/components/ui/Statements";
import { aboutHero, ceoNote, lifecycle, statements, values } from "@/content/about";
import styles from "./AboutSections.module.css";

// Section ids are the anchors the About mega menu links to (content/navigation.ts).

export function AboutHero() {
  return <PageHero id="who-we-are" {...aboutHero} />;
}

export function MissionVision() {
  return <Statements id="vision" label="Mission and vision" items={statements} />;
}

export function Values() {
  return (
    <section id="approach" className="section" aria-labelledby="values-title">
      <div className="container">
        <SectionHeader id="values-title" eyebrow="How we work" title="Four things we don’t compromise on." />
        <BenefitGrid items={values} />
      </div>
    </section>
  );
}

export function Lifecycle() {
  return (
    <section id="lifecycle" className="section section--subtle" aria-labelledby="lifecycle-title">
      <div className="container">
        <SectionHeader id="lifecycle-title" eyebrow="Approach to projects" title="From site to switch-on." lead="Every project follows the same disciplined path from first assessment to long-term performance. Four stages keep technical risk low, costs transparent and delivery on schedule." />
        <ProcessSteps steps={lifecycle} />
      </div>
    </section>
  );
}

/** The CEO's note from the company profile, beside their portrait. */
export function CeoNote() {
  return (
    <section id="leadership" className="section" aria-labelledby="ceo-title">
      <div className={`container ${styles.note}`}>
        <div className={styles.portrait}>
          <Image src={ceoNote.portrait} alt={`${ceoNote.name}, ${ceoNote.role} of Sarki Energy`} fill sizes="(min-width: 1024px) 440px, 100vw" />
        </div>
        <div>
          <SectionHeader id="ceo-title" eyebrow="A note from our CEO" title={ceoNote.title} />
          <div className={styles.letter}>
            <p className={styles.opening}>{ceoNote.opening}</p>
            {ceoNote.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <p>{ceoNote.signOff}</p>
            <p className={styles.signature}>
              <span className="heading-5">{ceoNote.name}</span>
              <span className={styles.role}>{ceoNote.role}, Sarki Energy Limited</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
