import { describe, expect, it } from "vitest";
import { fromDateString, monthOffset, toDateString } from "./yearMonth";

describe("monthOffset", () => {
  it("원점과 같은 달은 0이다", () => {
    expect(monthOffset({ year: 2020, month: 3 }, { year: 2020, month: 3 })).toBe(0);
  });

  it("해를 넘겨 센다", () => {
    expect(monthOffset({ year: 2027, month: 1 }, { year: 2020, month: 3 })).toBe(82);
  });

  it("원점보다 앞서면 음수다", () => {
    expect(monthOffset({ year: 2020, month: 2 }, { year: 2020, month: 3 })).toBe(-1);
  });
});

describe("toDateString, fromDateString", () => {
  it("한 자리 달을 두 자리로 쓰고 되돌리면 같다", () => {
    expect(toDateString({ year: 2026, month: 1 })).toBe("2026-01-01");
    expect(fromDateString("2026-01-01")).toEqual({ year: 2026, month: 1 });
    expect(fromDateString(toDateString({ year: 1999, month: 12 }))).toEqual({ year: 1999, month: 12 });
  });
});
