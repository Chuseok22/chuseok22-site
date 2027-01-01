import { Rich } from "@/shared/components/Rich";
import type { ApproachFormValues } from "../model/approachForm";
import styles from "./ApproachEntry.module.scss";

export function ApproachEntry({ title, body }: ApproachFormValues) {
  return (
    <div>
      <h3 className={styles.title} data-part="approachH3">
        {title}
      </h3>
      <p className={styles.body} data-part="approachP">
        <Rich value={body} />
      </p>
    </div>
  );
}
