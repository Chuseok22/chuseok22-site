import { sectionIds } from "@/shared/lib/sectionIds";
import { getCareer } from "../api/getCareer";
import { CareerEntry } from "./CareerEntry";
import styles from "./CareerSection.module.scss";

export async function CareerSection() {
  const entries = await getCareer();

  return (
    <section
      className={styles.section}
      id={sectionIds.career}
      aria-labelledby="career-title"
      data-part="careerSection"
    >
      <div className={styles.wrap}>
        <h2 className={styles.title} id="career-title" data-part="careerTitle">
          EXPERIENCE
        </h2>
        {entries.map((entry) => (
          <CareerEntry key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}
