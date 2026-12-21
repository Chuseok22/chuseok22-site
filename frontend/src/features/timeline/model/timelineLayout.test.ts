import { describe, expect, it } from "vitest";
import { axisTicks, layoutTimeline, visibleRange } from "./timelineLayout";
import type { TimelineItem } from "./types";

const range = { start: { year: 2020, month: 3 }, end: { year: 2027, month: 2 } };
const asOf = { year: 2026, month: 12 };
const columns = 84;
const chartWidth = 1144;

function item(overrides: Partial<TimelineItem> & Pick<TimelineItem, "id" | "start" | "end">): TimelineItem {
  return { label: overrides.id, category: "project", tier: "major", periodLabel: "", ...overrides };
}

function layout(items: TimelineItem[], width = chartWidth) {
  return layoutTimeline(items, range, asOf, width);
}

describe("layoutTimeline", () => {
  it("빈 입력은 빈 배치와 0개 단이다", () => {
    expect(layout([])).toEqual({ items: [], laneCount: 0, aboveTierCount: 0, belowTierCount: 0 });
  });

  it("진행 중 항목의 오른쪽 끝은 기준 달이다", () => {
    const [laidOut] = layout([item({ id: "a", start: { year: 2026, month: 1 }, end: "ongoing" })]).items;
    expect(laidOut.leftPercent).toBeCloseTo((70 / columns) * 100);
    expect(laidOut.widthPercent).toBeCloseTo(((81 - 70 + 1) / columns) * 100);
  });

  it("한 달짜리 항목의 폭은 한 칸이다", () => {
    const [laidOut] = layout([item({ id: "a", start: { year: 2026, month: 7 }, end: { year: 2026, month: 7 } })]).items;
    expect(laidOut.widthPercent).toBeCloseTo(100 / columns);
  });

  it("기간이 겹치면 다른 막대 줄, 겹치지 않으면 같은 줄이다", () => {
    const first = item({ id: "a", start: { year: 2021, month: 1 }, end: { year: 2021, month: 6 } });
    const overlapping = item({ id: "b", start: { year: 2021, month: 5 }, end: { year: 2021, month: 8 } });
    const apart = item({ id: "c", start: { year: 2023, month: 1 }, end: { year: 2023, month: 3 } });
    const { items, laneCount } = layout([first, overlapping, apart]);
    const lanes = Object.fromEntries(items.map((entry) => [entry.id, entry.lane]));
    expect(lanes.a).not.toBe(lanes.b);
    expect(lanes.c).toBe(lanes.a);
    expect(laneCount).toBe(2);
  });

  it("라벨은 시작 순으로 위와 아래에 번갈아 놓는다", () => {
    const items = [2021, 2022, 2023].map((year, index) =>
      item({ id: `i${index}`, start: { year, month: 1 }, end: { year, month: 2 } }),
    );
    expect(layout(items).items.map((entry) => entry.side)).toEqual(["above", "below", "above"]);
  });

  it("같은 쪽에서 라벨이 가로로 겹치면 한 단 더 멀리 놓는다", () => {
    const items = [
      item({ id: "a", label: "첫 번째 긴 이름의 항목", start: { year: 2022, month: 1 }, end: { year: 2022, month: 1 } }),
      item({ id: "b", label: "다른 쪽", start: { year: 2022, month: 2 }, end: { year: 2022, month: 2 } }),
      item({ id: "c", label: "세 번째 긴 이름의 항목", start: { year: 2022, month: 3 }, end: { year: 2022, month: 3 } }),
    ];
    const result = layout(items);
    expect(result.items.map((entry) => entry.tier)).toEqual([0, 0, 1]);
    expect(result.aboveTierCount).toBe(2);
    expect(result.belowTierCount).toBe(1);
  });

  it("폭이 좁아지면 겹침이 늘어 단이 더 필요하다", () => {
    const items = [2021, 2022, 2023, 2024, 2025].map((year, index) =>
      item({ id: `i${index}`, label: "라벨 이름", start: { year, month: 1 }, end: { year, month: 2 } }),
    );
    const wide = layout(items, 1144);
    const narrow = layout(items, 300);
    expect(narrow.aboveTierCount + narrow.belowTierCount).toBeGreaterThan(wide.aboveTierCount + wide.belowTierCount);
  });

  it("범위 끝을 넘는 항목은 범위로 잘린다", () => {
    const [laidOut] = layout([item({ id: "a", start: { year: 2026, month: 6 }, end: { year: 2028, month: 1 } })]).items;
    expect(laidOut.leftPercent + laidOut.widthPercent).toBeCloseTo(100);
  });

  it("범위 밖에만 있는 항목은 제외한다", () => {
    const outside = [
      item({ id: "before", start: { year: 2019, month: 1 }, end: { year: 2019, month: 12 } }),
      item({ id: "after", start: { year: 2027, month: 6 }, end: { year: 2027, month: 8 } }),
    ];
    expect(layout(outside).items).toEqual([]);
  });

  it("범위 앞에서 시작한 항목은 왼쪽 끝으로 잘린다", () => {
    const [laidOut] = layout([item({ id: "a", start: { year: 2019, month: 1 }, end: { year: 2020, month: 5 } })]).items;
    expect(laidOut.leftPercent).toBe(0);
  });

  it("라벨이 오른쪽 끝을 넘으면 오른쪽 정렬한다", () => {
    const items = [
      item({ id: "left", start: { year: 2021, month: 1 }, end: { year: 2021, month: 1 } }),
      item({ id: "right", start: { year: 2027, month: 1 }, end: { year: 2027, month: 1 } }),
    ];
    const byId = Object.fromEntries(layout(items).items.map((entry) => [entry.id, entry.alignEnd]));
    expect(byId).toEqual({ left: false, right: true });
  });

  it("시작이 끝보다 늦은 항목은 건너뛴다", () => {
    const invalid = item({ id: "bad", start: { year: 2023, month: 6 }, end: { year: 2023, month: 2 } });
    const notYetStarted = item({ id: "future", start: { year: 2027, month: 1 }, end: "ongoing" });
    const valid = item({ id: "ok", start: { year: 2022, month: 1 }, end: { year: 2022, month: 3 } });
    const { items, laneCount } = layout([invalid, notYetStarted, valid]);
    expect(items.map((entry) => entry.id)).toEqual(["ok"]);
    expect(laneCount).toBe(1);
    items.forEach((entry) => expect(entry.widthPercent).toBeGreaterThan(0));
  });

  it("leftPercent가 정확히 85이면 왼쪽 정렬이고 넘으면 오른쪽 정렬이다", () => {
    const twentyColumns = { start: { year: 2020, month: 1 }, end: { year: 2021, month: 8 } };
    const at = (month: number) =>
      layoutTimeline([item({ id: "a", start: { year: 2021, month }, end: { year: 2021, month } })], twentyColumns, asOf, 5000)
        .items[0];
    expect(at(6).leftPercent).toBe(85);
    expect(at(6).alignEnd).toBe(false);
    expect(at(7).alignEnd).toBe(true);
  });

  it("오른쪽 정렬 라벨은 정렬된 자리(왼쪽으로 펼쳐진 구간)로 겹침을 판단한다", () => {
    // 시작 위치만 보면 서로 멀지만, 둘 다 오른쪽 끝에 붙으므로 같은 쪽에서는 단이 갈린다
    const items = [
      item({ id: "a", start: { year: 2026, month: 6 }, end: { year: 2026, month: 6 } }),
      item({ id: "b", start: { year: 2026, month: 9 }, end: { year: 2026, month: 9 } }),
      item({ id: "c", start: { year: 2027, month: 1 }, end: { year: 2027, month: 1 } }),
    ];
    const result = layout(items);
    expect(result.items.map((entry) => entry.alignEnd)).toEqual([true, true, true]);
    expect(result.items.map((entry) => [entry.side, entry.tier])).toEqual([
      ["above", 0],
      ["below", 0],
      ["above", 1],
    ]);
  });

  it("라벨 구간이 정확히 맞닿으면 겹치지 않고 1px만 겹쳐도 겹친다", () => {
    // 한 칸 17px이면 두 칸 뒤 라벨의 시작이 34px 뒤다. 라벨 폭 18 + 양쪽 간격 8이 34이므로 맞닿는다
    const sameSideTier = (chartWidthPx: number) => {
      const items = [
        item({ id: "a", start: { year: 2021, month: 1 }, end: { year: 2021, month: 1 } }),
        item({ id: "b", start: { year: 2021, month: 2 }, end: { year: 2021, month: 2 } }),
        item({ id: "c", start: { year: 2021, month: 3 }, end: { year: 2021, month: 3 } }),
      ];
      return layout(items, chartWidthPx).items[2].tier;
    };
    expect(sameSideTier(84 * 17)).toBe(0);
    expect(sameSideTier(84 * 16.5)).toBe(1);
  });

  it("입력 순서와 상관없이 시작 순으로 배치한다", () => {
    const early = item({ id: "early", start: { year: 2021, month: 1 }, end: { year: 2021, month: 2 } });
    const late = item({ id: "late", start: { year: 2025, month: 1 }, end: { year: 2025, month: 2 } });
    const { items } = layout([late, early]);
    expect(items.map((entry) => entry.id)).toEqual(["early", "late"]);
    expect(items[0].lane).toBe(0);
  });
});

describe("axisTicks", () => {
  it("시작 달과 짝수 해의 1월, 마지막 해의 1월을 눈금으로 만든다", () => {
    const ticks = axisTicks(range);
    expect(ticks.map((tick) => tick.label)).toEqual(["2020.03", "2022", "2024", "2026", "2027"]);
    expect(ticks[0].leftPercent).toBe(0);
    expect(ticks[4].alignEnd).toBe(true);
  });
});

describe("visibleRange", () => {
  it("가장 이른 시작 달부터 가장 늦은 끝 달까지다", () => {
    const items = [
      item({ id: "a", start: { year: 2022, month: 2 }, end: { year: 2023, month: 5 } }),
      item({ id: "b", start: { year: 2024, month: 11 }, end: { year: 2025, month: 1 } }),
    ];
    expect(visibleRange(items, asOf)).toEqual({ start: { year: 2022, month: 2 }, end: { year: 2025, month: 1 } });
  });

  it("진행 중 항목의 끝은 기준 달이다", () => {
    const items = [item({ id: "a", start: { year: 2025, month: 1 }, end: "ongoing" })];
    expect(visibleRange(items, asOf).end).toEqual(asOf);
  });

  it("항목이 없으면 기준 달 한 칸이다", () => {
    expect(visibleRange([], asOf)).toEqual({ start: asOf, end: asOf });
  });
});
