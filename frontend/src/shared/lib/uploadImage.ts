"use server";

import { toFailure } from "./actionResult";
import { requestAsAdmin } from "./adminSession";
import { toMediaPath } from "./mediaPath";
import type { SizedImage } from "./storedImage";

export type UploadResult = { image: SizedImage } | { message: string };

// formData의 file에 이미지 하나를 담는다
export async function uploadImage(formData: FormData): Promise<UploadResult> {
  try {
    const { id, url, width, height } = await requestAsAdmin<{ id: string; url: string; width: number; height: number }>(
      "/api/admin/stored-files",
      { method: "POST", body: formData },
    );
    return { image: { storedFileId: id, url: toMediaPath(url), width, height } };
  } catch (error) {
    return { message: toFailure(error).message };
  }
}
