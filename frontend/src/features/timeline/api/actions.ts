"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import type { TimelineFormValues } from "../model/timelineForm";
import type { YearMonth } from "../model/yearMonth";

const adminPath = "/api/admin/timeline";
const itemsPath = `${adminPath}/items`;

function toRequestBody({ label, category, start, end, tier, periodLabel }: TimelineFormValues) {
  return { label, category, start, end, tier, periodLabel };
}

export async function saveTimelineAsOf(asOf: YearMonth): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/as-of`, { method: "PUT", body: { year: asOf.year, month: asOf.month } }, "기준 달을 저장했습니다");
}

export async function createTimelineItem(values: TimelineFormValues): Promise<ActionResult> {
  return writeAsAdmin(itemsPath, { method: "POST", body: toRequestBody(values) }, "추가했습니다");
}

export async function updateTimelineItem(id: string, values: TimelineFormValues): Promise<ActionResult> {
  return writeAsAdmin(`${itemsPath}/${encodeURIComponent(id)}`, { method: "PUT", body: toRequestBody(values) }, "저장했습니다");
}

export async function deleteTimelineItem(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${itemsPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveTimelineOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${itemsPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
