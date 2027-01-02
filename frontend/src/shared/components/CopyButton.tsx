"use client";

import { useEffect, useState, type MouseEvent } from "react";
import styles from "./CopyButton.module.scss";

const messages = { idle: "복사", copied: "복사했습니다", failed: "복사하지 못했습니다" };
const RESULT_SHOWN_MS = 2_000;

// 같은 figure 안의 코드를 복사한다. 코드를 props로 다시 받지 않아 페이지가 두 배로 커지지 않는다
export function CopyButton() {
  const [status, setStatus] = useState<keyof typeof messages>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), RESULT_SHOWN_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async (event: MouseEvent<HTMLButtonElement>) => {
    const code = event.currentTarget.closest("figure")?.querySelector("pre")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label={status === "idle" ? "코드 복사" : undefined}>
      <span aria-live="polite">{messages[status]}</span>
    </button>
  );
}
