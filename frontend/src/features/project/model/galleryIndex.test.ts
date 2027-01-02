import { describe, expect, it } from "vitest";
import { nextSlideIndex, toVisibleRange } from "./galleryIndex";

describe("nextSlideIndex", () => {
  it("처음에서 이전으로 가면 마지막으로 돌아간다", () => {
    expect(nextSlideIndex(0, 3, -1)).toBe(2);
  });

  it("마지막에서 다음으로 가면 처음으로 돌아간다", () => {
    expect(nextSlideIndex(2, 3, 1)).toBe(0);
  });

  it("중간에서는 한 칸 이동한다", () => {
    expect(nextSlideIndex(1, 3, 1)).toBe(2);
  });

  it("슬라이드가 없으면 0이다", () => {
    expect(nextSlideIndex(0, 0, 1)).toBe(0);
  });

  it("슬라이드가 하나면 제자리다", () => {
    expect(nextSlideIndex(0, 1, 1)).toBe(0);
    expect(nextSlideIndex(0, 1, -1)).toBe(0);
  });
});

describe("toVisibleRange", () => {
  const slots = (offset: number, width: number) =>
    Array.from({ length: 4 }, (_, index) => ({ left: offset + index * width, right: offset + (index + 1) * width }));

  it("한 장씩 보이면 그 번호다", () => {
    expect(toVisibleRange(slots(0, 300), 0, 300)).toBe("1");
    expect(toVisibleRange(slots(-600, 300), 0, 300)).toBe("3");
  });

  it("여러 장이 보이면 처음과 끝 번호다", () => {
    expect(toVisibleRange(slots(0, 100), 0, 300)).toBe("1–3");
    expect(toVisibleRange(slots(-100, 100), 0, 300)).toBe("2–4");
  });

  it("보이는 장이 없으면 첫 장으로 본다", () => {
    expect(toVisibleRange([], 0, 300)).toBe("1");
  });
});
