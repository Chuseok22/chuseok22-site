import { expect, it } from "vitest";
import { toPostDate } from "./postDate";

it.each([
  ["2026-11-27T15:00:00Z", "2026-11-28"],
  ["2026-11-27T14:59:59Z", "2026-11-27"],
  ["2026-12-31T15:00:00Z", "2027-01-01"],
])("%s는 한국 날짜로 %s이다", (publishedAt, expected) => {
  expect(toPostDate(publishedAt)).toBe(expected);
});
