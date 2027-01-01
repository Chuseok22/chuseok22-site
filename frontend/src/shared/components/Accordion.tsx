import type { AccordionRow } from "@/shared/lib/accordionRow";
import styles from "./Accordion.module.scss";

interface AccordionProps {
  rows: readonly AccordionRow[];
  // 측정 훅(data-part)이 필요한 화면만 넘긴다
  parts?: { summary: string; copy: string };
}

export function Accordion({ rows, parts }: AccordionProps) {
  return (
    <div className={styles.accordion}>
      {rows.map((row, index) => (
        <details className={styles.row} key={index}>
          <summary className={styles.summary} data-part={parts?.summary}>
            <span className={styles.label}>{row.label}</span>
            <span className={styles.preview}>{row.summary}</span>
            <span className={styles.marker} aria-hidden="true" />
          </summary>
          <div className={styles.copy} data-part={parts?.copy}>
            {row.body}
          </div>
        </details>
      ))}
    </div>
  );
}
