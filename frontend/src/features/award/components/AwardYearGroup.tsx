import { DateText } from "@/shared/components/DateText";
import type { AwardYear } from "../model/types";
import styles from "./AwardYearGroup.module.scss";

export function AwardYearGroup({ year, items }: AwardYear) {
  return (
    <div className={styles.year} data-part="awardYear">
      <h3 className={styles.yearLabel} data-part="awardH3">
        {year}
      </h3>
      <div>
        {items.map((item) => (
          <article className={styles.item} key={item.id}>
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
  );
}
