import { DateText } from "@/shared/components/DateText";
import { SplitSection } from "@/shared/components/SplitSection";
import { sectionIds } from "@/shared/lib/sectionIds";
import { getAwards } from "../api/getAwards";
import styles from "./AwardsSection.module.scss";

export async function AwardsSection() {
  const years = await getAwards();

  return (
    <SplitSection id={sectionIds.awards} title="Awards" parts={{ section: "awardsSection", title: "honorsTitle" }}>
      {years.map((year) => (
        <div className={styles.year} key={year.year} data-part="awardYear">
          <h3 className={styles.yearLabel} data-part="awardH3">
            {year.year}
          </h3>
          <div>
            {year.items.map((item) => (
              <article className={styles.item} key={item.title}>
                <h4 className={styles.itemTitle}>{item.title}</h4>
                <p className={styles.description}>{item.description}</p>
                <p className={styles.source}>
                  <span>{item.source}</span>
                  <DateText className={styles.date} label={item.date} />
                </p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </SplitSection>
  );
}
