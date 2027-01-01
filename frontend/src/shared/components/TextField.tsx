import type { ComponentPropsWithRef } from "react";
import styles from "./TextField.module.scss";

interface TextFieldProps extends ComponentPropsWithRef<"input"> {
  label: string;
  // 두 칸 배치에서 한 줄을 다 쓴다
  isWide?: boolean;
}

export function TextField({ label, isWide = false, ...input }: TextFieldProps) {
  return (
    <label className={isWide ? `${styles.field} ${styles.wide}` : styles.field}>
      <span className={styles.label}>
        {label}
        {input.required ? null : <small>선택</small>}
      </span>
      <input className={styles.input} {...input} />
    </label>
  );
}
