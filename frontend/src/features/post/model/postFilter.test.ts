import { describe, expect, it } from "vitest";
import { parsePostFilter, toBlogPath } from "./postFilter";

const empty = { category: "", tag: "", keyword: "", page: 1 };

describe("parsePostFilter", () => {
  it("조건이 없으면 첫 페이지다", () => {
    expect(parsePostFilter({})).toEqual(empty);
  });

  it("앞뒤 공백을 지우고 여러 번 온 값은 첫 번째를 쓴다", () => {
    expect(parsePostFilter({ keyword: "  도커 ", tag: ["Java", "Go"], page: "3" })).toEqual({ ...empty, keyword: "도커", tag: "Java", page: 3 });
  });

  it.each([["0", 1], ["-1", 1], ["1.5", 1], ["abc", 1], ["", 1], ["99999999", 10_000]])("page=%s는 %i로 읽는다", (page, expected) => {
    expect(parsePostFilter({ page }).page).toBe(expected);
  });

  it("백엔드가 거절하는 값을 보내지 않는다", () => {
    const { keyword } = parsePostFilter({ keyword: `\0${"가".repeat(200)}` });
    expect(keyword).toBe("가".repeat(100));
  });
});

describe("toBlogPath", () => {
  it("기본값은 주소에 넣지 않는다", () => {
    expect(toBlogPath(empty)).toBe("/blog");
  });

  it("특수 글자가 있어도 다시 읽으면 같다", () => {
    const filter = { category: "infra", tag: "C#", keyword: "100% & 도커", page: 2 };
    const query = new URL(toBlogPath(filter), "https://example.com").searchParams;
    expect(parsePostFilter(Object.fromEntries(query))).toEqual(filter);
  });
});
