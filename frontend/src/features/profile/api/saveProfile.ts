"use server";

import { refresh } from "next/cache";
import { type ActionResult, toFailure } from "@/shared/lib/actionResult";
import { requestAsAdmin } from "@/shared/lib/adminSession";
import { type ProfileFormValues, toProfileRequest } from "../model/profileForm";

export async function saveProfile(values: ProfileFormValues): Promise<ActionResult> {
  try {
    await requestAsAdmin("/api/admin/profile", { method: "PUT", body: toProfileRequest(values) });
  } catch (error) {
    return toFailure(error);
  }
  refresh();
  return { isSuccess: true, message: "저장했습니다" };
}
