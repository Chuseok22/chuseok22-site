"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import type { AwardFormValues } from "../model/awardForm";

const adminPath = "/api/admin/awards";

export async function createAward(values: AwardFormValues): Promise<ActionResult> {
  return writeAsAdmin(adminPath, { method: "POST", body: values }, "추가했습니다");
}

export async function updateAward(id: string, values: AwardFormValues): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/${encodeURIComponent(id)}`, { method: "PUT", body: values }, "저장했습니다");
}

export async function deleteAward(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveAwardOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
