import { categoryNames, type TimelineItem } from "../model/types";
import styles from "./TimelineRow.module.scss";

export function TimelineRow({ label, category, periodLabel }: Pick<TimelineItem, "label" | "category" | "periodLabel">) {
  return (
    <li className={styles.row} data-category={category}>
      <span className={styles.marker} aria-hidden="true" />
      <div className={styles.content}>
        <small className={styles.category}>{categoryNames[category]}</small>
        <strong className={styles.label}>{label}</strong>
        <span className={styles.date} data-part="rowDate">
          {periodLabel}
        </span>
      </div>
    </li>
  );
}
