"use server";

import type { ActionResult } from "@/shared/lib/actionResult";
import { writeAsAdmin } from "@/shared/lib/writeAsAdmin";
import { type ProfileFormValues, toProfileRequest } from "../model/profileForm";

export async function saveProfile(values: ProfileFormValues): Promise<ActionResult> {
  return writeAsAdmin("/api/admin/profile", { method: "PUT", body: toProfileRequest(values) }, "저장했습니다");
}
