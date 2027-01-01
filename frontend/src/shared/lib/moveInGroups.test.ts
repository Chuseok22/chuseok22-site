import { expect, it } from "vitest";
import { moveInGroups } from "./moveInGroups";

const grouped = [
  { id: "a1", group: "2026" },
  { id: "a2", group: "2026" },
  { id: "b1", group: "2022—23" },
  { id: "b2", group: "2022—23" },
];
const ids = (items: readonly { id: string }[]) => items.map(({ id }) => id).join(" ");

it("묶음이 없으면 옮긴 자리 그대로다", () => {
  const plain: { id: string; group?: string }[] = [{ id: "a" }, { id: "b" }, { id: "c" }];
  expect(ids(moveInGroups(plain, 0, 2))).toBe("b c a");
});

it("묶음 안에서 순서를 바꾼다", () => {
  expect(ids(moveInGroups(grouped, 0, 1))).toBe("a2 a1 b1 b2");
});

it("다른 묶음 사이에 놓으면 자기 묶음으로 돌아간다", () => {
  expect(ids(moveInGroups(grouped, 0, 2))).toBe("a2 a1 b1 b2");
  expect(ids(moveInGroups(grouped, 3, 1))).toBe("a1 a2 b2 b1");
});

it("맨 앞에 놓으면 묶음 전체가 앞으로 온다", () => {
  expect(ids(moveInGroups(grouped, 2, 0))).toBe("b1 b2 a1 a2");
});
