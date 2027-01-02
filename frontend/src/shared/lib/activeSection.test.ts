import { describe, expect, it } from "vitest";
import { getActiveSectionId } from "./activeSection";

const sections = [
  { id: "a", top: 100 },
  { id: "b", top: 500 },
  { id: "c", top: 900 },
];
// 문서가 충분히 길어 끝의 영향이 없는 위치
const at = (scrollY: number) => ({ scrollY, maxScroll: 10_000, viewportHeight: 600, lineOffset: 80 });

describe("getActiveSectionId", () => {
  it("첫 섹션 위에서는 null, 마지막 섹션 아래에서는 마지막 id다", () => {
    expect(getActiveSectionId(sections, at(0))).toBeNull();
    expect(getActiveSectionId(sections, at(5000))).toBe("c");
    expect(getActiveSectionId([], at(100))).toBeNull();
  });

  it("섹션 상단이 기준선에 닿으면 그 섹션이고, 0.5px 아래까지 허용한다", () => {
    expect(getActiveSectionId(sections, at(419))).toBe("a");
    expect(getActiveSectionId(sections, at(420))).toBe("b");
    expect(getActiveSectionId([{ id: "b", top: 500.5 }], at(420))).toBe("b");
    expect(getActiveSectionId([{ id: "b", top: 500.6 }], at(420))).toBeNull();
  });
});

// 홈의 실제 크기(1440px 폭). 타임라인은 "전체 이력"에서 길어진다
const home = [
  { id: "projects", top: 273 },
  { id: "career", top: 747 },
  { id: "approach", top: 1421 },
  { id: "background", top: 1852 },
  { id: "awards", top: 2921 },
  { id: "blog", top: 3752 },
  { id: "timeline", top: 4273 },
];
const homeHeight = 4973;
const fullHistoryHeight = homeHeight + 211;

describe.each([700, 900, 1080, 1400])("문서의 끝, 화면 높이 %i", (viewportHeight) => {
  const activeAt = (scrollY: number, pageHeight = homeHeight) =>
    getActiveSectionId(home, { scrollY, maxScroll: pageHeight - viewportHeight, viewportHeight, lineOffset: 108 });
  const bottom = homeHeight - viewportHeight;

  it("끝까지 내리는 동안 모든 섹션을 차례로 한 번씩 지난다", () => {
    const visited: (string | null)[] = [];
    for (let scrollY = 0; scrollY <= bottom; scrollY += 1) {
      const id = activeAt(scrollY);
      if (id !== visited.at(-1)) visited.push(id);
    }
    expect(visited).toEqual([null, ...home.map(({ id }) => id)]);
  });

  it("맨 아래에서 조금 올리거나 문서가 길어져도 마지막 섹션이다", () => {
    expect(activeAt(bottom)).toBe("timeline");
    expect(activeAt(bottom - 20)).toBe("timeline");
    const clickedTimeline = Math.min(4273 - 84, bottom);
    expect(activeAt(clickedTimeline, fullHistoryHeight)).toBe("timeline");
  });

  it("맨 위까지 올라올 수 있는 섹션으로 가면 그 섹션이다", () => {
    for (const { id, top } of home) {
      if (top - 84 <= bottom) expect(activeAt(top - 84)).toBe(id);
    }
  });
});

it("휴대폰 폭에서도 마지막 섹션이 펼쳐져 문서가 길어져도 그대로다", () => {
  const sections = [
    { id: "blog", top: 5241 },
    { id: "timeline", top: 5730 },
  ];
  const position = { scrollY: 5616, viewportHeight: 844, lineOffset: 108 };
  expect(getActiveSectionId(sections, { ...position, maxScroll: 5616 })).toBe("timeline");
  expect(getActiveSectionId(sections, { ...position, maxScroll: 5902 })).toBe("timeline");
});

describe("짧은 문서", () => {
  it("맨 위에서는 기준선을 내리지 않고, 맨 아래에서는 마지막 섹션이다", () => {
    const position = { maxScroll: 50, viewportHeight: 1000, lineOffset: 80 };
    expect(getActiveSectionId(sections, { ...position, scrollY: 0 })).toBeNull();
    expect(getActiveSectionId(sections, { ...position, scrollY: 50 })).toBe("c");
  });

  it("스크롤할 수 없으면 마지막 섹션이다", () => {
    expect(getActiveSectionId(sections, { scrollY: 0, maxScroll: 0, viewportHeight: 1000, lineOffset: 80 })).toBe("c");
  });
});
