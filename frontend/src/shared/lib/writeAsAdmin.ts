import "server-only";
import { refresh } from "next/cache";
import { type ActionResult, toFailure } from "./actionResult";
import { requestAsAdmin } from "./adminSession";

// 관리자 쓰기 액션의 공통 흐름. 성공하면 지금 화면의 데이터를 다시 가져온다. Server Action에서만 부른다
export async function writeAsAdmin(
  path: string,
  request: { method: "POST" | "PUT" | "DELETE"; body?: unknown },
  successMessage: string,
): Promise<ActionResult> {
  try {
    await requestAsAdmin(path, request);
  } catch (error) {
    return toFailure(error);
  }
  refresh();
  return { isSuccess: true, message: successMessage };
}
