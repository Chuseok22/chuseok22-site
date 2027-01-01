import type { AccordionRow } from "@/shared/lib/accordionRow";
import styles from "./CareerFold.module.scss";

// 어두운 섹션 전용 접기 목록. 공용 Accordion은 밝은 배경 기준이라 쓰지 않는다
export function CareerFold({ rows, isCompact }: { rows: readonly AccordionRow[]; isCompact: boolean }) {
  return (
    <div className={isCompact ? styles.compact : undefined}>
      {rows.map((row, index) => (
        <details className={styles.fold} key={index}>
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
