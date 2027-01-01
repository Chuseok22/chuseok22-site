import type { ProjectPanel } from "../model/types";
import styles from "./ProjectPanelView.module.scss";

export function ProjectPanelView({ panel }: { panel: ProjectPanel }) {
  return (
    <div className={styles.panel}>
      <h4 className={styles.title}>{panel.title}</h4>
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
              <dt className={styles.figureLabel}>{figure.label}</dt>
              <dd className={styles.figureValue}>{figure.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
