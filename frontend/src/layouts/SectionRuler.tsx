"use client";

import { Fragment } from "react";
import { useActiveSectionId } from "@/shared/hooks/useActiveSectionId";
import type { NavigationItem } from "./navigationItems";
import styles from "./SectionRuler.module.scss";

const shortTicksBetweenSections = 3;

export function SectionRuler({ items }: { items: readonly NavigationItem[] }) {
  const activeId = useActiveSectionId(items.map((item) => item.id), { startsAtFirst: true });

  return (
    <nav className={styles.ruler} aria-label="섹션 바로가기" data-part="sectionRuler">
      <ul className={styles.ticks}>
        {items.map((item, index) => (
          <Fragment key={item.id}>
            <li>
              <a
                className={styles.longTick}
                href={`#${item.id}`}
                tabIndex={-1}
                aria-current={item.id === activeId ? "true" : undefined}
              >
                <span className={styles.label}>{item.label}</span>
              </a>
            </li>
            {index < items.length - 1 &&
              Array.from({ length: shortTicksBetweenSections }, (_, shortIndex) => (
                <li key={shortIndex} className={styles.shortTick} aria-hidden="true" />
              ))}
          </Fragment>
        ))}
      </ul>
    </nav>
  );
}
