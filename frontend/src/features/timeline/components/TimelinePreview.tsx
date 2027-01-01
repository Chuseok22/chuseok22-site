import type { TimelineFormValues } from "../model/timelineForm";
import styles from "./TimelinePreview.module.scss";
import { TimelineRow } from "./TimelineRow";

// 막대는 다른 항목과 함께 놓여야 뜻이 있어 좁은 화면의 한 줄만 보여 준다
export function TimelinePreview({ item }: { item: TimelineFormValues }) {
  return (
    <ul className={styles.preview}>
      <TimelineRow {...item} />
    </ul>
  );
}
