import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { AwardItem, AwardYear } from "./types";

export type AwardFormValues = Omit<AwardItem, "id"> & { year: string };

export const awardAdminPath = "/admin/awards";

export const emptyAward: AwardFormValues = { year: "", title: "", description: "", source: "", date: "" };

// 백엔드 검증과 같은 길이다. 연도와 날짜는 백엔드가 형식으로 검사한다
export const awardMaxLengths = { title: 100, description: 300, source: 100 } as const;

const typedDash = /\s*[-–—~]\s*/g;

// 자판으로 치기 쉬운 하이픈을 공개 화면의 표기(2022—23, 2022.03 — 2023.06)로 바꾼다
export function toAwardRequest({ year, title, description, source, date }: AwardFormValues): AwardFormValues {
  return {
    year: year.trim().replace(typedDash, "—"),
    title,
    description,
    source,
    date: date.trim().replace(typedDash, " — "),
  };
}

export function getAwardStatus(years: readonly AwardYear[]): ContentStatus {
  const count = years.reduce((total, { items }) => total + items.length, 0);
  if (count === 0) return { filled: 0, total: 1, missing: ["수상을 아직 쓰지 않았습니다"] };
  return { filled: count, total: count, missing: [] };
}
