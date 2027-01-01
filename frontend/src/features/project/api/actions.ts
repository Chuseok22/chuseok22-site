"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import { type ProjectFormValues, toProjectRequest } from "../model/projectForm";

const path = "/api/admin/projects";

export async function createProject(values: ProjectFormValues): Promise<ActionResult> {
  return writeAsAdmin(path, { method: "POST", body: toProjectRequest(values) }, "추가했습니다");
}

export async function updateProject(id: string, values: ProjectFormValues): Promise<ActionResult> {
  return writeAsAdmin(`${path}/${encodeURIComponent(id)}`, { method: "PUT", body: toProjectRequest(values) }, "저장했습니다");
}

export async function deleteProject(id: string): Promise<ActionResult> {
  return writeAsAdmin(`${path}/${encodeURIComponent(id)}`, { method: "DELETE" }, "지웠습니다");
}

export async function saveProjectOrder(ids: string[]): Promise<ActionResult> {
  return writeAsAdmin(`${path}/order`, { method: "PUT", body: { ids } }, "순서를 저장했습니다");
}
