"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import type { QualificationFormValues, RecordGroupFormValues } from "../model/backgroundForm";

const groupPath = "/api/admin/background/groups";
const qualificationPath = "/api/admin/background/qualifications";

export async function createRecordGroup({ title, rows }: RecordGroupFormValues): Promise<ActionResult> {
  return writeAsAdmin(groupPath, { method: "POST", body: { title, rows } }, "추가했습니다");
}

export async function updateRecordGroup(id: string, { title, rows }: RecordGroupFormValues): Promise<ActionResult> {
  return writeAsAdmin(`${groupPath}/${encodeURIComponent(id)}`, { method: "PUT", body: { title, rows } }, "저장했습니다");
}

export async function deleteRecordGroup(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${groupPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveRecordGroupOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${groupPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}

export async function createQualification({ name, description, issuer, date }: QualificationFormValues): Promise<ActionResult> {
  return writeAsAdmin(qualificationPath, { method: "POST", body: { name, description, issuer, date } }, "추가했습니다");
}

export async function updateQualification(
  id: string,
  { name, description, issuer, date }: QualificationFormValues,
): Promise<ActionResult> {
  return writeAsAdmin(
    `${qualificationPath}/${encodeURIComponent(id)}`,
    { method: "PUT", body: { name, description, issuer, date } },
    "저장했습니다",
  );
}

export async function deleteQualification(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${qualificationPath}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveQualificationOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${qualificationPath}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
