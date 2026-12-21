import { describe, expect, it } from "vitest";
import { toDateTimeValue } from "./dateTimeValue";

describe("toDateTimeValue", () => {
  it("연.월.일을 하이픈 날짜로 바꾼다", () => {
    expect(toDateTimeValue("2026.03.27")).toBe("2026-03-27");
  });

  it("연.월을 하이픈 연월로 바꾼다", () => {
    expect(toDateTimeValue("2026.11")).toBe("2026-11");
  });

  it("연도만 있어도 유효한 값이다", () => {
    expect(toDateTimeValue("2026")).toBe("2026");
  });

  it("기간이나 날짜가 아닌 글은 undefined다", () => {
    expect(toDateTimeValue("2022.03 — 2023.06")).toBeUndefined();
    expect(toDateTimeValue("")).toBeUndefined();
    expect(toDateTimeValue("진행 중")).toBeUndefined();
  });
});
