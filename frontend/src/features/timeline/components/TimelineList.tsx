import type { TimelineItem } from "../model/types";
import { sortByStartDescending } from "../model/sortByStartDescending";
import { TimelineRow } from "./TimelineRow";
import styles from "./TimelineList.module.scss";

export function TimelineList({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className={styles.list}>
      {sortByStartDescending(items).map((item) => (
        <TimelineRow key={item.id} {...item} />
      ))}
    </ol>
  );
}
