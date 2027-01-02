"use client";

import { useEffect, useRef } from "react";
import { useActiveSectionId } from "@/shared/hooks/useActiveSectionId";
import type { MarkdownHeading } from "@/shared/lib/markdownTree";
import styles from "./PostContents.module.scss";

function HeadingLinks({ headings, activeId }: { headings: readonly MarkdownHeading[]; activeId?: string | null }) {
  return (
    <ul className={styles.headings}>
      {headings.map(({ id, text, level }) => (
        <li key={id}>
          <a className={styles.link} href={`#${id}`} data-level={level} aria-current={id === activeId ? "true" : undefined}>
            {text}
          </a>
        </li>
      ))}
    </ul>
  );
}

// 좁은 화면에서는 본문 앞에 접어 둔다
export function FoldedContents({ headings }: { headings: readonly MarkdownHeading[] }) {
  return (
    <details className={styles.folded}>
      <summary className={styles.summary}>목차</summary>
      <nav aria-label="목차">
        <HeadingLinks headings={headings} />
      </nav>
    </details>
  );
}

// 넓은 화면에서는 본문 옆에서 지금 읽는 제목의 눈금이 길어진다
export function PostContents({ headings }: { headings: readonly MarkdownHeading[] }) {
  const navRef = useRef<HTMLElement>(null);
  const activeId = useActiveSectionId(headings.map(({ id }) => id));

  // 목차가 화면보다 길면 지금 읽는 제목이 보이도록 목차만 넘긴다
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !link) return;
    const linkTop = link.getBoundingClientRect().top - nav.getBoundingClientRect().top + nav.scrollTop;
    nav.scrollTop = linkTop - nav.clientHeight / 2;
  }, [activeId]);

  return (
    <nav className={styles.side} ref={navRef} aria-label="목차" data-part="postContents">
      <HeadingLinks headings={headings} activeId={activeId} />
    </nav>
  );
}
