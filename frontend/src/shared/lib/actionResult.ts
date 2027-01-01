import "server-only";
import { BackendError } from "./backend";

export interface ActionResult {
  isSuccess: boolean;
  message: string;
}

const unavailableMessage = "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요";

// 4xx는 백엔드가 쓴 안내를 그대로 보여 주고, 그 밖의 실패는 원인을 로그에만 남긴다
export function toFailure(error: unknown): ActionResult {
  if (error instanceof BackendError && error.status < 500) return { isSuccess: false, message: error.message };
  console.error(error);
  return { isSuccess: false, message: unavailableMessage };
}
