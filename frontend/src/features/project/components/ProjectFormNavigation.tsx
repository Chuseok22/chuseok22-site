"use client";

import { Button } from "@mantine/core";
import styles from "./ProjectFormNavigation.module.scss";

// 긴 폼의 구역으로 바로 간다. 링크로 두면 저장하지 않은 입력이 있을 때 떠날지 묻게 된다
export function ProjectFormNavigation({ sections }: { sections: readonly { id: string; title: string }[] }) {
  const moveTo = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView();
    section?.focus({ preventScroll: true });
  };

  return (
    <nav className={styles.navigation} aria-label="구역 바로 가기">
      {sections.map(({ id, title }) => (
        <Button key={id} variant="default" size="xs" onClick={() => moveTo(id)}>
          {title}
        </Button>
      ))}
    </nav>
  );
}
