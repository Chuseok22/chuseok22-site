import type { RecordGroup } from "../model/types";
import { BackgroundGroup } from "./BackgroundGroup";
import styles from "./RecordGroupEntry.module.scss";

export function RecordGroupEntry({ title, rows }: Omit<RecordGroup, "id">) {
  return (
    <BackgroundGroup title={title}>
      {rows.map((row, index) => (
        // 줄에는 id가 없고 같은 글이 두 번 올 수 있다
        <article className={styles.row} key={index} data-part="historyRow">
          <h4 className={styles.rowTitle} data-part="historyTitle">
            {row.title}
          </h4>
          <p className={styles.period}>{row.period}</p>
          <span className={styles.logo} aria-hidden="true" />
          {row.description ? <p className={styles.description}>{row.description}</p> : null}
        </article>
      ))}
    </BackgroundGroup>
  );
}
