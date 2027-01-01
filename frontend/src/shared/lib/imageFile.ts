import { unstable_rethrow } from "next/navigation";
import { requestFailedMessage } from "./runAction";
import { uploadImage, type UploadResult } from "./uploadImage";

// 백엔드 제한과 같다
export const maxImageBytes = 10 * 1024 * 1024;
export const acceptedImageTypes = ["image/jpeg", "image/png", "image/webp"];

const rejectionMessages: Record<string, string> = {
  "file-too-large": "파일은 10MB 이하만 올릴 수 있습니다",
  "file-invalid-type": "JPG, PNG, WebP 이미지만 올릴 수 있습니다",
  "too-many-files": "이미지를 하나만 골라 주세요",
};

// code는 Dropzone이 파일을 거절한 이유다
export function toRejectionMessage(code = ""): string {
  return rejectionMessages[code] ?? "이 파일은 올릴 수 없습니다";
}

// 연결이 끊겨도 던지지 않고 안내 문구로 돌려준다
export async function uploadImageFile(file: File): Promise<UploadResult> {
  const formData = new FormData();
  formData.set("file", file);
  return uploadImage(formData).catch((failure: unknown): UploadResult => {
    unstable_rethrow(failure);
    return { message: requestFailedMessage };
  });
}
