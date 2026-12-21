import { describe, expect, it } from "vitest";
import { getActiveSectionId } from "./activeSection";

const sections = [
  { id: "a", top: 100 },
  { id: "b", top: 500 },
  { id: "c", top: 900 },
];

describe("getActiveSectionId", () => {
  it("첫 섹션 위에서는 null이다", () => {
    expect(getActiveSectionId(sections, 0, 80)).toBeNull();
  });

  it("두 섹션 사이에서는 앞 섹션을 돌려준다", () => {
    expect(getActiveSectionId(sections, 300, 80)).toBe("a");
  });

  it("경계(top === scrollY + headerOffset)에서는 해당 섹션이다", () => {
    expect(getActiveSectionId(sections, 420, 80)).toBe("b");
    expect(getActiveSectionId(sections, 419, 80)).toBe("a");
  });

  it("기준선보다 소수 픽셀 아래인 섹션도 해당 섹션이다", () => {
    expect(getActiveSectionId([{ id: "b", top: 500.08 }], 420, 80)).toBe("b");
  });

  it("허용치 경계: 기준선보다 0.5px 아래까지는 해당 섹션, 0.6px부터는 앞 섹션이다", () => {
    const pair = [
      { id: "a", top: 100 },
      { id: "b", top: 500 },
    ];
    expect(getActiveSectionId(pair, 420, 80)).toBe("b");
    expect(getActiveSectionId([{ id: "a", top: 100 }, { id: "b", top: 500.5 }], 420, 80)).toBe("b");
    expect(getActiveSectionId([{ id: "a", top: 100 }, { id: "b", top: 500.6 }], 420, 80)).toBe("a");
  });

  it("마지막 섹션 아래에서는 마지막 id다", () => {
    expect(getActiveSectionId(sections, 5000, 80)).toBe("c");
  });

  it("빈 배열에서는 null이다", () => {
    expect(getActiveSectionId([], 100, 80)).toBeNull();
  });

  it("페이지 맨 아래에서는 기준선에 닿지 못한 마지막 짧은 섹션도 활성이다", () => {
    expect(getActiveSectionId(sections, 100, 80, true)).toBe("c");
  });

  it("맨 아래가 아니면 기준선 규칙을 따른다", () => {
    expect(getActiveSectionId(sections, 100, 80, false)).toBe("a");
  });

  it("맨 아래여도 섹션이 없으면 null이다", () => {
    expect(getActiveSectionId([], 100, 80, true)).toBeNull();
  });
});
