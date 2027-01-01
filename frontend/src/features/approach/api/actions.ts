"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import type { ApproachFormValues } from "../model/approachForm";

const adminPath = "/api/admin/approaches";

export async function createApproach({ title, body }: ApproachFormValues): Promise<ActionResult> {
  return writeAsAdmin(adminPath, { method: "POST", body: { title, body } }, "추가했습니다");
}

export async function updateApproach(id: string, { title, body }: ApproachFormValues): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/${encodeURIComponent(id)}`, { method: "PUT", body: { title, body } }, "저장했습니다");
}

export async function deleteApproach(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveApproachOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
