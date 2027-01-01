"use client";

import { Toaster as SonnerToaster } from "sonner";
import styles from "./Toaster.module.scss";

// 편집 화면 아래에 붙은 저장 줄을 가리지 않는다
const offset = { bottom: "var(--layout-admin-toast-offset)" };

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      offset={offset}
      mobileOffset={offset}
      closeButton
      icons={{ success: null, error: null }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: "닫기",
        classNames: { toast: styles.toast, error: styles.error, title: styles.title, closeButton: styles.close },
      }}
      containerAriaLabel="알림"
    />
  );
}
