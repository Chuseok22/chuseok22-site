"use client";

import { useEffect, useRef } from "react";
import { useActiveSectionId } from "@/shared/hooks/useActiveSectionId";
import type { PostHeading } from "../model/types";
import styles from "./PostContents.module.scss";

function HeadingLinks({ headings, activeId }: { headings: readonly PostHeading[]; activeId?: string | null }) {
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
export function FoldedContents({ headings }: { headings: readonly PostHeading[] }) {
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
export function PostContents({ headings }: { headings: readonly PostHeading[] }) {
  const navRef = useRef<HTMLElement>(null);
  const activeId = useActiveSectionId(headings.map(({ id }) => id));

  // 본문은 껍데기보다 늦게 도착해, 제목 주소로 바로 들어오면 브라우저가 그 제목을 찾지 못하고 맨 위에 남는다
  useEffect(() => {
    if (window.scrollY > 0) return;
    const { href, hash } = window.location;
    const target = headings.find(({ id }) => new URL(`#${id}`, href).hash === hash);
    if (target) document.getElementById(target.id)?.scrollIntoView({ behavior: "instant" });
  }, [headings]);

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
