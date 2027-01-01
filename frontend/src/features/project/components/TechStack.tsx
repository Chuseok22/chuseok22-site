import type { Project } from "../model/types";
import styles from "./TechStack.module.scss";

export function TechStack({ groups }: { groups: Project["techGroups"] }) {
  const preview = groups.flatMap((group) => group.items).join(" · ");

  return (
    <details className={styles.stack} open>
      <summary className={styles.summary} data-part="techSummary">
        <span>사용 기술</span>
        <span className={styles.preview}>{preview}</span>
        <span className={styles.marker} aria-hidden="true" />
      </summary>
      {groups.map((group, groupIndex) => (
        <div className={styles.group} key={groupIndex}>
          <p className={styles.groupLabel}>{group.label}</p>
          <ul className={styles.chips}>
            {group.items.map((item, itemIndex) => (
              <li className={styles.item} key={itemIndex} data-part="chip">
                <span className={styles.chip}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}
