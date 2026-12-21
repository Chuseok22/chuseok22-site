"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { axisTicks, layoutTimeline } from "../model/timelineLayout";
import type { TimelineCategory, TimelineItem } from "../model/types";
import type { YearMonth } from "../model/yearMonth";
import styles from "./TimelineGantt.module.scss";

// 서버 렌더와 첫 그리기에서 쓰는 차트 폭(px). 마운트 뒤 실제 폭으로 다시 배치한다
const DEFAULT_CHART_WIDTH_PX = 1144;

const categoryNames: Record<TimelineCategory, string> = {
  project: "프로젝트",
  career: "경력",
  activity: "활동",
  education: "교육",
};

interface TimelineGanttProps {
  items: readonly TimelineItem[];
  range: { start: YearMonth; end: YearMonth };
  asOf: YearMonth;
}

function useChartWidth() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(DEFAULT_CHART_WIDTH_PX);

  useLayoutEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const observer = new ResizeObserver(([entry]) => {
      // 목록 보기에서는 간트가 숨겨져 폭이 0이다. 그때는 마지막 폭을 유지한다
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  return { chartRef, width };
}

export function TimelineGantt({ items, range, asOf }: TimelineGanttProps) {
  const { chartRef, width } = useChartWidth();
  const itemById = new Map(items.map((item) => [item.id, item]));
  const { items: laidOut, laneCount, aboveTierCount, belowTierCount } = layoutTimeline(items, range, asOf, width);

  const chartStyle = {
    "--lane-count": laneCount,
    "--above-tiers": aboveTierCount,
    "--below-tiers": belowTierCount,
  } as CSSProperties;

  return (
    <div className={styles.gantt}>
      <div className={styles.ticks} aria-hidden="true">
        <div className={styles.tickTrack}>
          {axisTicks(range).map((tick) => (
            <span
              key={tick.label}
              className={tick.alignEnd ? `${styles.tick} ${styles.tickEnd}` : styles.tick}
              style={{ left: `${tick.leftPercent}%` }}
            >
              {tick.label}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.chart} ref={chartRef} style={chartStyle}>
        <div className={styles.axis} aria-hidden="true" />
        <ul className={styles.entries}>
          {laidOut.map((entry) => {
            const item = itemById.get(entry.id);
            if (!item) return null;
            const entryStyle = {
              "--lane": entry.lane,
              "--tier": entry.tier,
              "--left": `${entry.leftPercent}%`,
              "--width": `${entry.widthPercent}%`,
            } as CSSProperties;
            return (
              <li
                key={entry.id}
                className={styles.entry}
                style={entryStyle}
                data-category={item.category}
                data-tier={item.tier}
                data-ongoing={item.end === "ongoing"}
                data-side={entry.side}
                data-align-end={entry.alignEnd}
              >
                <span className={styles.leader} aria-hidden="true" />
                <span className={styles.mark} aria-hidden="true" />
                <div className={styles.label}>
                  <small className={styles.category}>{categoryNames[item.category]}</small>
                  <strong className={styles.name}>{item.label}</strong>
                  <span className={styles.period}>{item.periodLabel}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
