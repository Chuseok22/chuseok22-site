import type { Project } from "../model/types";
import styles from "./TechStack.module.scss";

export function TechStack({ groups }: { groups: Project["techGroups"] }) {
  return (
    <dl className={styles.stack}>
      {groups.map((group, groupIndex) => (
        <div className={styles.group} key={groupIndex}>
          <dt className={styles.label}>{group.label}</dt>
          <dd className={styles.chips}>
            {group.items.map((item, itemIndex) => (
              <span className={styles.chip} key={itemIndex}>
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
