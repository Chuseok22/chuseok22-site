import { describe, expect, it } from "vitest";
import { nextSlideIndex } from "./galleryIndex";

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
