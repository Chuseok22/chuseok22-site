import type { ReactNode } from "react";
import styles from "./LabeledRows.module.scss";

// 이름은 왼쪽, 내용은 오른쪽에 두는 줄 목록. 좁은 칸에서는 위아래로 쌓는다
export function LabeledRows({ children }: { children: ReactNode }) {
  return <div className={styles.rows}>{children}</div>;
}

interface LabeledRowProps {
  label: string;
  // 이름 아래의 짧은 요약
  note?: string;
  headingLevel?: 3 | 4;
  children: ReactNode;
}

export function LabeledRow({ label, note, headingLevel = 3, children }: LabeledRowProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div className={styles.row}>
      <div>
        <Heading className={styles.label}>{label}</Heading>
        {note ? <p className={styles.note}>{note}</p> : null}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
