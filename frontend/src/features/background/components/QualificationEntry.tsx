import { DateText } from "@/shared/components/DateText";
import type { QualificationFormValues } from "../model/backgroundForm";
import styles from "./QualificationEntry.module.scss";

export function QualificationEntry({ name, description, issuer, date }: QualificationFormValues) {
  return (
    <article className={styles.qualification} data-part="qualification">
      <h4 className={styles.name}>
        <span>{name}</span>
        <span className={styles.description}>{description}</span>
      </h4>
      <div className={styles.meta}>
        <span>{issuer}</span>
        <DateText className={styles.date} label={date} />
      </div>
    </article>
  );
}
