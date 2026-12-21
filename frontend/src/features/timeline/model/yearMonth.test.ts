import { describe, expect, it } from "vitest";
import { monthOffset } from "./yearMonth";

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
