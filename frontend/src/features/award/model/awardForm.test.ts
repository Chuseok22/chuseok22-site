import { describe, expect, it } from "vitest";
import { emptyAward, toAwardRequest } from "./awardForm";

describe("toAwardRequest", () => {
  it.each([
    ["2022-23", "2022—23"],
    [" 2022 – 23 ", "2022—23"],
    ["2022—23", "2022—23"],
    ["2026", "2026"],
  ])("연도 %j를 %j로 바꾼다", (typed, expected) => {
    expect(toAwardRequest({ ...emptyAward, year: typed }).year).toBe(expected);
  });

  it.each([
    ["2022.03-2023.06", "2022.03 — 2023.06"],
    ["2022.03 ~ 2023.06", "2022.03 — 2023.06"],
    ["2022.03 — 2023.06", "2022.03 — 2023.06"],
    [" 2026.11 ", "2026.11"],
  ])("날짜 %j를 %j로 바꾼다", (typed, expected) => {
    expect(toAwardRequest({ ...emptyAward, date: typed }).date).toBe(expected);
  });

  it("제목의 하이픈은 그대로 둔다", () => {
    expect(toAwardRequest({ ...emptyAward, title: "A-B" }).title).toBe("A-B");
  });
});
