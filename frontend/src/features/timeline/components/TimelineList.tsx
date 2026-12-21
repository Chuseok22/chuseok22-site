import type { TimelineItem } from "../model/types";
import { sortByStartDescending } from "../model/sortByStartDescending";
import styles from "./TimelineList.module.scss";

export function TimelineList({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className={styles.list}>
      {sortByStartDescending(items).map((item) => (
        <li className={styles.row} key={item.id} data-category={item.category}>
          <span className={styles.marker} aria-hidden="true" />
          <strong className={styles.label}>{item.label}</strong>
          <span className={styles.date} data-part="rowDate">
            {item.periodLabel}
          </span>
        </li>
      ))}
    </ol>
  );
}
