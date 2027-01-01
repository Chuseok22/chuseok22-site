import type { ReactNode } from "react";
import styles from "./BackgroundGroup.module.scss";

export function BackgroundGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div data-part="recordGroup">
      <h3 className={styles.title} data-part="recordH3">
        {title}
      </h3>
      {children}
    </div>
  );
}
