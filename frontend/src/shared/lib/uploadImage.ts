"use server";

import { toFailure } from "./actionResult";
import { requestAsAdmin } from "./adminSession";
import { toMediaPath } from "./mediaPath";
import type { StoredImage } from "./storedImage";

export type UploadResult = { image: StoredImage } | { message: string };

// formData의 file에 이미지 하나를 담는다
export async function uploadImage(formData: FormData): Promise<UploadResult> {
  try {
    const { id, url } = await requestAsAdmin<{ id: string; url: string }>("/api/admin/stored-files", { method: "POST", body: formData });
    return { image: { storedFileId: id, url: toMediaPath(url) } };
  } catch (error) {
    return { message: toFailure(error).message };
  }
}
