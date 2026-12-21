import type { YearMonth } from "./yearMonth";

export type TimelineCategory = "project" | "career" | "activity" | "education";

export interface TimelineItem {
  id: string;
  label: string;
  category: TimelineCategory;
  start: YearMonth;
  end: YearMonth | "ongoing";
  tier: "major" | "all";
  // 화면에 그대로 보이는 기간 문구(예: "2026.01 — 현재")
  periodLabel: string;
}
