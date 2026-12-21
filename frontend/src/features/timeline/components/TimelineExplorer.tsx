"use client";

import { useMemo, useState } from "react";
import type { TimelineItem } from "../model/types";
import { visibleRange } from "../model/timelineLayout";
import type { YearMonth } from "../model/yearMonth";
import { TimelineGantt } from "./TimelineGantt";
import { TimelineList } from "./TimelineList";
import styles from "./TimelineExplorer.module.scss";

type RangeMode = "major" | "all";

const rangeOptions: readonly { mode: RangeMode; label: string }[] = [
  { mode: "major", label: "주요 활동" },
  { mode: "all", label: "전체 이력" },
];

interface TimelineExplorerProps {
  titleId: string;
  items: readonly TimelineItem[];
  asOf: YearMonth;
}

// 목록과 간트는 같은 데이터와 같은 범위 토글을 쓰고, 어느 쪽이 보일지는 CSS가 정한다
export function TimelineExplorer({ titleId, items, asOf }: TimelineExplorerProps) {
  const [mode, setMode] = useState<RangeMode>("major");
  const visibleItems = useMemo(
    () => (mode === "all" ? items : items.filter((item) => item.tier === "major")),
    [items, mode],
  );
  // 범위는 보이는 항목에 맞춰 토글마다 달라진다
  const range = useMemo(() => visibleRange(visibleItems, asOf), [visibleItems, asOf]);

  return (
    <>
      <div className={styles.head} data-part="chronHead">
        <div>
          <h2 className={styles.title} id={titleId}>
            Timeline
          </h2>
          <p className={styles.asOf}>
            {asOf.year}년 {asOf.month}월 기준
          </p>
        </div>
        <div className={styles.toggle} role="group" aria-label="보기 범위">
          {rangeOptions.map((option) => (
            <button
              key={option.mode}
              type="button"
              className={styles.toggleButton}
              aria-pressed={mode === option.mode}
              onClick={() => setMode(option.mode)}
              data-part={option.mode === "major" ? "rangeBtn" : undefined}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.panel}>
        <TimelineList items={visibleItems} />
        <TimelineGantt items={visibleItems} range={range} asOf={asOf} />
      </div>
    </>
  );
}
