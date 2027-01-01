import type { ComponentPropsWithRef } from "react";
import styles from "./Button.module.scss";

export function Button({ className = "", type = "button", ...button }: ComponentPropsWithRef<"button">) {
  return <button type={type} className={`${styles.button} ${className}`} {...button} />;
}
