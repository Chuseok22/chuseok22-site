import { Skeleton, Text, Title } from "@mantine/core";
import { type ReactNode, Suspense } from "react";
import styles from "./AdminPage.module.scss";

export function AdminPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <Title order={1}>{title}</Title>
        <Text c="dimmed">{description}</Text>
      </header>
      <Suspense
        fallback={
          <div className={styles.loading} role="status" aria-label="불러오는 중">
            <Skeleton className={styles.block} />
            <Skeleton className={styles.block} />
          </div>
        }
      >
        {children}
      </Suspense>
    </>
  );
}
