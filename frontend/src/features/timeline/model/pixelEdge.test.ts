import { describe, expect, it } from "vitest";
import { pixelEdgeHeights, pixelFillShare } from "./pixelEdge";

describe("pixelEdgeHeights", () => {
  it("같은 입력이면 같은 출력이다", () => {
    expect(pixelEdgeHeights(40, 7)).toEqual(pixelEdgeHeights(40, 7));
  });

  it("열 수만큼의 길이를 돌려준다", () => {
    expect(pixelEdgeHeights(25, 1)).toHaveLength(25);
  });

  it("모든 값이 0 이상 1 이하다", () => {
    for (const height of pixelEdgeHeights(200, 3)) {
      expect(height).toBeGreaterThanOrEqual(0);
      expect(height).toBeLessThanOrEqual(1);
    }
  });

  it("seed가 다르면 결과가 다르다", () => {
    expect(pixelEdgeHeights(30, 1)).not.toEqual(pixelEdgeHeights(30, 2));
  });

  it("열이 0이면 빈 배열이다", () => {
    expect(pixelEdgeHeights(0, 1)).toEqual([]);
  });
});

describe("pixelFillShare", () => {
  it("해안선 위는 가득 차고 번짐이 끝난 아래는 빈다", () => {
    expect(pixelFillShare(0, 0)).toBe(1);
    expect(pixelFillShare(1, 1)).toBe(0);
  });

  it("noise가 어떤 값이어도 0 이상 1 이하다", () => {
    for (const depth of [0.01, 0.5, 0.99]) {
      for (const noise of [0, 0.5, 1]) {
        expect(pixelFillShare(depth, noise)).toBeGreaterThanOrEqual(0);
        expect(pixelFillShare(depth, noise)).toBeLessThanOrEqual(1);
      }
    }
  });

  it("깊을수록 작아진다", () => {
    expect(pixelFillShare(0.7, 0.5)).toBeLessThan(pixelFillShare(0.3, 0.5));
  });
});
