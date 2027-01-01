import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { Timeline, TimelineItem } from "./types";
import { monthOffset, type YearMonth } from "./yearMonth";

// 달은 고르기 전에 비어 있을 수 있다
export type TimelineFormValues = Omit<TimelineItem, "id" | "start" | "end"> & {
  start: YearMonth | null;
  end: TimelineItem["end"] | null;
};

export const timelineAdminPath = "/admin/timeline";

export const emptyTimelineItem: TimelineFormValues = {
  label: "",
  category: "project",
  start: null,
  end: null,
  tier: "major",
  periodLabel: "",
};

// 백엔드 검증과 같은 길이다
export const timelineTextMaxLength = 100;

// 고칠 것이 있으면 안내 문구를 돌려준다
export function findEndProblem(start: YearMonth | null, end: TimelineFormValues["end"]): string | undefined {
  if (end === null) return "끝나는 달을 고르거나 진행 중을 선택해 주세요";
  if (start !== null && end !== "ongoing" && monthOffset(end, start) < 0) return "시작하는 달보다 빠를 수 없습니다";
}

export function getTimelineStatus({ asOf, items }: Timeline): ContentStatus {
  const missing = [
    ...(asOf === null ? ["타임라인의 기준 달을 아직 정하지 않았습니다"] : []),
    ...(items.length === 0 ? ["타임라인 항목을 아직 쓰지 않았습니다"] : []),
  ];
  const filled = items.length + (asOf === null ? 0 : 1);
  return { filled, total: filled + missing.length, missing };
}
