import { type ReactNode, Suspense } from "react";
import styles from "./AdminPage.module.scss";

export function AdminPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h1 className={styles.title}>{title}</h1>
      <Suspense fallback={<p className={styles.loading}>불러오는 중</p>}>{children}</Suspense>
    </>
  );
}
