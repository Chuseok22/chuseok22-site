import { describe, expect, it } from "vitest";
import { findEndProblem } from "./timelineForm";

const start = { year: 2026, month: 1 };

describe("findEndProblem", () => {
  it("같은 달, 이후, 진행 중은 받는다", () => {
    expect(findEndProblem(start, start)).toBeUndefined();
    expect(findEndProblem(start, { year: 2027, month: 1 })).toBeUndefined();
    expect(findEndProblem(start, "ongoing")).toBeUndefined();
  });

  it("해가 넘어가도 시작보다 이르면 막는다", () => {
    expect(findEndProblem(start, { year: 2025, month: 12 })).toBe("시작하는 달보다 빠를 수 없습니다");
  });

  it("고르지 않으면 막고, 시작이 비어 있으면 순서는 따지지 않는다", () => {
    expect(findEndProblem(start, null)).toBe("끝나는 달을 고르거나 진행 중을 선택해 주세요");
    expect(findEndProblem(null, start)).toBeUndefined();
  });
});
