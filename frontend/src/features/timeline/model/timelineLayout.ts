import type { TimelineItem } from "./types";
import { monthOffset, type YearMonth } from "./yearMonth";

// 라벨 폭은 글자 수로 어림한 값이다. 겹침 판단에만 쓰고 실제 폭은 CSS가 정한다
const CJK_NAME_WIDTH_PX = 13.5;
const LATIN_NAME_WIDTH_PX = 8;
const CJK_PERIOD_WIDTH_PX = 10;
const LATIN_PERIOD_WIDTH_PX = 4.8;
const LABEL_PADDING_PX = 10;
const LABEL_GAP_PX = 8;
// 라벨은 막대 시작점보다 조금 왼쪽에서 시작한다
const LABEL_LEFT_OFFSET_PX = 8;
const TICK_YEAR_STEP = 2;
const ALIGN_END_THRESHOLD_PERCENT = 85;

export interface LaidOutItem {
  id: string;
  // 막대가 놓이는 줄(0부터)
  lane: number;
  leftPercent: number;
  widthPercent: number;
  side: "above" | "below";
  // 축에서 가까운 단이 0이다
  tier: number;
  alignEnd: boolean;
}

export interface TimelineLayout {
  items: LaidOutItem[];
  laneCount: number;
  aboveTierCount: number;
  belowTierCount: number;
}

export interface AxisTick {
  label: string;
  leftPercent: number;
  alignEnd: boolean;
}

interface Span {
  start: number;
  end: number;
}

function overlaps(a: Span, b: Span): boolean {
  return a.start < b.end && b.start < a.end;
}

function toPercent(column: number, columnCount: number): number {
  return (column / columnCount) * 100;
}

function textWidth(text: string, cjkWidth: number, latinWidth: number): number {
  return [...text].reduce((sum, character) => sum + (character.charCodeAt(0) > 0x2fff ? cjkWidth : latinWidth), 0);
}

function estimateLabelWidth(item: TimelineItem): number {
  const nameWidth = textWidth(item.label, CJK_NAME_WIDTH_PX, LATIN_NAME_WIDTH_PX);
  const periodWidth = textWidth(item.periodLabel, CJK_PERIOD_WIDTH_PX, LATIN_PERIOD_WIDTH_PX);
  return Math.max(nameWidth, periodWidth) + LABEL_PADDING_PX;
}

interface PlacedItem {
  id: string;
  startColumn: number;
  endColumn: number;
  labelWidth: number;
}

// 막대는 겹치지 않는 가장 위 줄에, 라벨은 위아래로 번갈아 놓되 겹치면 한 단 더 멀리 놓는다
export function layoutTimeline(
  items: readonly TimelineItem[],
  range: { start: YearMonth; end: YearMonth },
  asOf: YearMonth,
  chartWidthPx: number,
): TimelineLayout {
  const lastColumn = monthOffset(range.end, range.start);
  const columnCount = lastColumn + 1;

  const placedItems = items
    .flatMap<PlacedItem>((item) => {
      const rawStart = monthOffset(item.start, range.start);
      const rawEnd = monthOffset(item.end === "ongoing" ? asOf : item.end, range.start);
      // 끝이 시작보다 이르면 폭이 0 이하가 되므로 그리지 않는다
      if (rawStart > rawEnd || rawEnd < 0 || rawStart > lastColumn) return [];
      return [
        {
          id: item.id,
          startColumn: Math.max(rawStart, 0),
          endColumn: Math.min(rawEnd, lastColumn),
          labelWidth: estimateLabelWidth(item),
        },
      ];
    })
    .sort((a, b) => a.startColumn - b.startColumn);

  const lanes: Span[][] = [];
  const tiers: Record<"above" | "below", Span[][]> = { above: [], below: [] };

  const laidOut = placedItems.map<LaidOutItem>((placed, index) => {
    const barSpan = { start: placed.startColumn, end: placed.endColumn + 1 };
    let lane = lanes.findIndex((occupied) => occupied.every((other) => !overlaps(barSpan, other)));
    if (lane === -1) {
      lane = lanes.length;
      lanes.push([]);
    }
    lanes[lane].push(barSpan);

    const leftPercent = toPercent(placed.startColumn, columnCount);
    const leftPx = Math.max((leftPercent / 100) * chartWidthPx - LABEL_LEFT_OFFSET_PX, 0);
    const alignEnd = leftPx + placed.labelWidth > chartWidthPx || leftPercent > ALIGN_END_THRESHOLD_PERCENT;
    const labelStart = alignEnd ? chartWidthPx - placed.labelWidth : leftPx;
    const labelSpan = { start: labelStart - LABEL_GAP_PX, end: labelStart + placed.labelWidth + LABEL_GAP_PX };

    const side = index % 2 === 0 ? "above" : "below";
    const sideTiers = tiers[side];
    let tier = sideTiers.findIndex((occupied) => occupied.every((other) => !overlaps(labelSpan, other)));
    if (tier === -1) {
      tier = sideTiers.length;
      sideTiers.push([]);
    }
    sideTiers[tier].push(labelSpan);

    return {
      id: placed.id,
      lane,
      leftPercent,
      widthPercent: toPercent(placed.endColumn - placed.startColumn + 1, columnCount),
      side,
      tier,
      alignEnd,
    };
  });

  return {
    items: laidOut,
    laneCount: lanes.length,
    aboveTierCount: tiers.above.length,
    belowTierCount: tiers.below.length,
  };
}

// 보이는 항목을 모두 담는 가장 좁은 범위다. 진행 중 항목은 기준 달까지로 본다
export function visibleRange(items: readonly TimelineItem[], asOf: YearMonth): { start: YearMonth; end: YearMonth } {
  return items.reduce(
    (range, item) => {
      const end = item.end === "ongoing" ? asOf : item.end;
      return {
        start: monthOffset(item.start, range.start) < 0 ? item.start : range.start,
        end: monthOffset(end, range.end) > 0 ? end : range.end,
      };
    },
    items.length === 0 ? { start: asOf, end: asOf } : { start: items[0].start, end: items[0].end === "ongoing" ? asOf : items[0].end },
  );
}

// 시작 달, 범위 안의 짝수 해 1월, 마지막 해 1월에 눈금을 둔다
export function axisTicks(range: { start: YearMonth; end: YearMonth }): AxisTick[] {
  const columnCount = monthOffset(range.end, range.start) + 1;
  const januaries: number[] = [];
  for (let year = range.start.year + 1; year <= range.end.year; year += 1) {
    const isStep = (year - range.start.year) % TICK_YEAR_STEP === 0;
    if (isStep || year === range.end.year) januaries.push(year);
  }

  const startTick: AxisTick = {
    label: `${range.start.year}.${String(range.start.month).padStart(2, "0")}`,
    leftPercent: 0,
    alignEnd: false,
  };
  const yearTicks = januaries.map((year) => {
    const leftPercent = toPercent(monthOffset({ year, month: 1 }, range.start), columnCount);
    return { label: String(year), leftPercent, alignEnd: leftPercent > ALIGN_END_THRESHOLD_PERCENT };
  });
  return [startTick, ...yearTicks];
}
