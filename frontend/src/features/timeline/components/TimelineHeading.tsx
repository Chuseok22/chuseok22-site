import styles from "./TimelineHeading.module.scss";

// 제목과 그 아래 한 줄. 기준 달이나 비어 있다는 안내가 들어간다
export function TimelineHeading({ note }: { note: string }) {
  return (
    <div>
      <h2 className={styles.title}>Timeline</h2>
      <p className={styles.note}>{note}</p>
    </div>
  );
}
