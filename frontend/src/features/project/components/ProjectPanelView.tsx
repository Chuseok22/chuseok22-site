import type { ProjectPanel } from "../model/types";
import styles from "./ProjectPanelView.module.scss";

// 화면 캡처가 없을 때 그 자리를 채우는 요약
export function ProjectPanelView({ panel }: { panel: ProjectPanel }) {
  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>{panel.title}</h2>
      {panel.kind === "scope" ? (
        <dl className={styles.rows}>
          {panel.rows.map((row, index) => (
            <div className={styles.row} key={index}>
              <dt className={styles.label}>{row.label}</dt>
              <dd className={styles.value}>{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <dl className={styles.figures}>
          {panel.figures.map((figure, index) => (
            <div className={styles.figure} key={index}>
              <dt className={styles.label}>{figure.label}</dt>
              <dd className={styles.figureValue}>{figure.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
