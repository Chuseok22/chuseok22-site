import { describe, expect, it } from "vitest";
import { getReadingProgress } from "./readingProgress";

describe("getReadingProgress", () => {
  it("maxScroll이 0 이하이면 0이다", () => {
    expect(getReadingProgress(100, 0)).toBe(0);
    expect(getReadingProgress(100, -10)).toBe(0);
  });

  it("맨 위는 0, 맨 아래는 1이다", () => {
    expect(getReadingProgress(0, 1000)).toBe(0);
    expect(getReadingProgress(1000, 1000)).toBe(1);
  });

  it("음수와 초과 입력은 0..1로 제한한다", () => {
    expect(getReadingProgress(-50, 1000)).toBe(0);
    expect(getReadingProgress(1500, 1000)).toBe(1);
  });

  it("중간값을 비율로 돌려준다", () => {
    expect(getReadingProgress(500, 1000)).toBe(0.5);
  });
});
