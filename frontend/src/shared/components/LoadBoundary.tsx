"use client";

import { catchError, type ErrorInfo } from "next/error";
import type { ReactNode } from "react";
import { Button } from "./Button";
import styles from "./LoadBoundary.module.scss";

// 한 부분을 불러오지 못해도 화면의 나머지는 보이게 한다. fallback이 없으면 안내와 다시 시도를 보여 준다
function LoadFailure({ fallback }: { fallback?: ReactNode }, { retry }: ErrorInfo) {
  if (fallback) return fallback;

  return (
    <div className={styles.failure} role="alert">
      <p>내용을 불러오지 못했습니다.</p>
      <Button onClick={retry}>다시 시도</Button>
    </div>
  );
}

export const LoadBoundary = catchError(LoadFailure);
