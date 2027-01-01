"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import type { CareerFormValues } from "../model/careerForm";

const adminPath = "/api/admin/careers";

export async function createCareer({ organization, role, employer, period, features }: CareerFormValues): Promise<ActionResult> {
  return writeAsAdmin(adminPath, { method: "POST", body: { organization, role, employer, period, features } }, "추가했습니다");
}

export async function updateCareer(
  id: string,
  { organization, role, employer, period, features }: CareerFormValues,
): Promise<ActionResult> {
  return writeAsAdmin(
    `${adminPath}/${encodeURIComponent(id)}`,
    { method: "PUT", body: { organization, role, employer, period, features } },
    "저장했습니다",
  );
}

export async function deleteCareer(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveCareerOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${adminPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
