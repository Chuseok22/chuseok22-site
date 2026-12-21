import type { RichText } from "@/shared/lib/richText";
import styles from "./Rich.module.scss";

export function Rich({ value }: { value: RichText }) {
  return (
    <>
      {value.map((segment, index) => {
        if (typeof segment === "string") {
          return segment;
        }
        return segment.emphasis === "bold" ? (
          <strong key={index}>{segment.text}</strong>
        ) : (
          <span key={index} className={styles.underline}>
            {segment.text}
          </span>
        );
      })}
    </>
  );
}
