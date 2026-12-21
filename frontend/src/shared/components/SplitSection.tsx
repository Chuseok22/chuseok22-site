import type { ReactNode } from "react";
import styles from "./SplitSection.module.scss";

interface SplitSectionProps {
  id: string;
  title: ReactNode;
  // 모바일 폭에서 제목을 한 단계 작게 쓰는 섹션만 켠다
  compactTitle?: boolean;
  // 측정 훅(data-part)이 필요한 화면만 넘긴다
  parts?: { section: string; title: string };
  children: ReactNode;
}

export function SplitSection({ id, title, compactTitle = false, parts, children }: SplitSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section className={styles.section} id={id} aria-labelledby={titleId} data-part={parts?.section}>
      <div className={styles.wrap}>
        <h2
          className={compactTitle ? `${styles.title} ${styles.compactTitle}` : styles.title}
          id={titleId}
          data-part={parts?.title}
        >
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
