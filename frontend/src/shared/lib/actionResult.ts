import "server-only";
import { unstable_rethrow } from "next/navigation";
import { BackendError } from "./backend";

export interface ActionResult {
  isSuccess: boolean;
  message: string;
}

const unavailableMessage = "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요";

// 4xx는 백엔드가 쓴 안내를 그대로 보여 주고, 그 밖의 실패는 원인을 로그에만 남긴다
export function toFailure(error: unknown): ActionResult {
  // 로그인 화면으로 보내는 redirect도 예외로 던져지므로 삼키지 않는다
  unstable_rethrow(error);
  if (error instanceof BackendError && error.status < 500) return { isSuccess: false, message: error.message };
  console.error(error);
  return { isSuccess: false, message: unavailableMessage };
}
