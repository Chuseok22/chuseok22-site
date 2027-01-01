import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { ApproachItem } from "./types";

export type ApproachFormValues = Omit<ApproachItem, "id">;

export const approachAdminPath = "/admin/approach";

export const emptyApproach: ApproachFormValues = { title: "", body: [] };

// 백엔드 검증과 같은 길이다
export const approachTitleMaxLength = 100;

export function getApproachStatus(items: readonly ApproachItem[]): ContentStatus {
  if (items.length === 0) return { filled: 0, total: 1, missing: ["일하는 방식을 아직 쓰지 않았습니다"] };
  return { filled: items.length, total: items.length, missing: [] };
}
