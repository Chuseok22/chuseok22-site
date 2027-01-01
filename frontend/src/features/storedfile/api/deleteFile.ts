"use server";

import { refresh } from "next/cache";
import { type ActionResult, toFailure } from "@/shared/lib/actionResult";
import { requestAsAdmin } from "@/shared/lib/adminSession";

export async function deleteFile(id: string): Promise<ActionResult> {
  try {
    await requestAsAdmin(`/api/admin/stored-files/${encodeURIComponent(id)}`, { method: "DELETE" });
  } catch (error) {
    return toFailure(error);
  }
  refresh();
  return { isSuccess: true, message: "지웠습니다" };
}
