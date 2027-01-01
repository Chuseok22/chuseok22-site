"use client";

import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import type { ReactNode } from "react";
import styles from "./AdminProvider.module.scss";
import { adminCssVariables, adminTheme } from "./adminTheme";

export function AdminProvider({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={adminTheme} cssVariablesResolver={adminCssVariables} forceColorScheme="light">
      <ModalsProvider modalProps={{ centered: true, closeButtonProps: { "aria-label": "닫기" } }}>{children}</ModalsProvider>
      {/* 아래에 붙은 저장 막대를 가리지 않게 위에 띄운다 */}
      <Notifications position="top-right" classNames={{ root: styles.notifications }} />
    </MantineProvider>
  );
}
