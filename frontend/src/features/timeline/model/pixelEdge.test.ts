import { describe, expect, it } from "vitest";
import { pixelEdgeHeights } from "./pixelEdge";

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
