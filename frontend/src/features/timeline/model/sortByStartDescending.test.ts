import { describe, expect, it } from "vitest";
import { sortByStartDescending } from "./sortByStartDescending";
import type { TimelineItem } from "./types";

function item(id: string, year: number, month: number): TimelineItem {
  return { id, label: id, category: "project", start: { year, month }, end: "ongoing", tier: "major", periodLabel: "" };
}

describe("sortByStartDescending", () => {
  it("시작이 늦은 항목이 앞에 온다", () => {
    const sorted = sortByStartDescending([item("old", 2021, 3), item("new", 2026, 1), item("mid", 2024, 9)]);
    expect(sorted.map((entry) => entry.id)).toEqual(["new", "mid", "old"]);
  });

  it("같은 해는 달로 가른다", () => {
    const sorted = sortByStartDescending([item("jan", 2025, 1), item("dec", 2025, 12)]);
    expect(sorted.map((entry) => entry.id)).toEqual(["dec", "jan"]);
  });

  it("시작이 같으면 입력 순서를 지킨다", () => {
    const sorted = sortByStartDescending([item("first", 2025, 5), item("second", 2025, 5)]);
    expect(sorted.map((entry) => entry.id)).toEqual(["first", "second"]);
  });

  it("2000년 이전도 올바르게 정렬하고 입력 배열은 바꾸지 않는다", () => {
    const input = [item("a", 1999, 12), item("b", 1990, 1)];
    expect(sortByStartDescending(input).map((entry) => entry.id)).toEqual(["a", "b"]);
    expect(input.map((entry) => entry.id)).toEqual(["a", "b"]);
  });
});
