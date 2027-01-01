import type { ReactNode } from "react";
import styles from "./ReadingPage.module.scss";

// 홈이 아닌 공개 화면의 본문 틀
export function ReadingPage({ children }: { children: ReactNode }) {
  return (
    <main className={styles.page} id="main">
      {children}
    </main>
  );
}
