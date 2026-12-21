import type { AccordionRow } from "@/shared/lib/accordionRow";
import styles from "./CareerFold.module.scss";

// 어두운 섹션 전용 접기 목록. 공용 Accordion은 밝은 배경 기준이라 쓰지 않는다
export function CareerFold({ rows }: { rows: readonly AccordionRow[] }) {
  return (
    <div className={styles.folds}>
      {rows.map((row) => (
        <details className={styles.fold} key={row.label}>
          <summary className={styles.summary} data-part="careerFold">
            <h5 className={styles.label}>{row.label}</h5>
            <span className={styles.preview}>{row.summary}</span>
            <span className={styles.marker} aria-hidden="true" />
          </summary>
          <p className={styles.copy}>{row.body}</p>
        </details>
      ))}
    </div>
  );
}
