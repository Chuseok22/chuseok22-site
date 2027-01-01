import { toast } from "sonner";
import type { ActionResult } from "./actionResult";

const successDurationMs = 4000;

// 오류는 읽기 전에 사라지지 않게 닫을 때까지 둔다
export function showResult({ isSuccess, message }: ActionResult): void {
  if (isSuccess) toast.success(message, { duration: successDurationMs });
  else toast.error(message, { duration: Infinity });
}
