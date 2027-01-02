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
  children: ReactNode;
}

export function LabeledRow({ label, note, children }: LabeledRowProps) {
  return (
    <div className={styles.row}>
      <div>
        <h4 className={styles.label}>{label}</h4>
        {note ? <p className={styles.note}>{note}</p> : null}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
