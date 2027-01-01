"use client";

import { notifications } from "@mantine/notifications";
import { IconAlertTriangle, IconCheck } from "@tabler/icons-react";
import { unstable_rethrow } from "next/navigation";
import type { ActionResult } from "./actionResult";

export const requestFailedMessage = "요청을 보내지 못했습니다. 연결을 확인하고 다시 시도해 주세요";

const successDurationMs = 4000;
const iconSize = "var(--font-size-lg)";

// Server Action을 부르고 결과를 알림으로 보여 준다. 성공했는지를 돌려준다
export async function runAction(action: () => Promise<ActionResult>): Promise<boolean> {
  notifications.clean();
  const { isSuccess, message } = await action().catch((error: unknown): ActionResult => {
    unstable_rethrow(error);
    return { isSuccess: false, message: requestFailedMessage };
  });
  notifications.show({
    message,
    icon: isSuccess ? <IconCheck size={iconSize} /> : <IconAlertTriangle size={iconSize} />,
    // 오류는 읽기 전에 사라지지 않게 닫을 때까지 둔다
    autoClose: isSuccess ? successDurationMs : false,
    closeButtonProps: { "aria-label": "닫기" },
  });
  return isSuccess;
}
