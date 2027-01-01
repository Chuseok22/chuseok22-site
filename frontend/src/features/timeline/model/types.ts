import type { YearMonth } from "./yearMonth";

export type TimelineCategory = "project" | "career" | "activity" | "education";
export type TimelineTier = "major" | "all";

export interface TimelineItem {
  id: string;
  label: string;
  category: TimelineCategory;
  start: YearMonth;
  end: YearMonth | "ongoing";
  tier: TimelineTier;
  // 화면에 그대로 보이는 기간 문구(예: "2026.01 — 현재")
  periodLabel: string;
}

export interface Timeline {
  // 기준 달을 정한 적이 없으면 null이다
  asOf: YearMonth | null;
  items: readonly TimelineItem[];
}

export const categoryNames: Record<TimelineCategory, string> = {
  project: "프로젝트",
  career: "경력",
  activity: "활동",
  education: "교육",
};
