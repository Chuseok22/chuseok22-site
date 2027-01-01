"use client";

import { createContext, type Dispatch, type SetStateAction, useContext, useEffect } from "react";

// 올리는 중인 이미지 칸의 수를 폼에 알린다. 폼 밖에서는 아무 일도 하지 않는다
export const UploadGuardContext = createContext<Dispatch<SetStateAction<number>>>(() => {});

export function useUploadGuard(isUploading: boolean): void {
  const setUploadCount = useContext(UploadGuardContext);

  useEffect(() => {
    if (!isUploading) return;
    setUploadCount((count) => count + 1);
    return () => setUploadCount((count) => count - 1);
  }, [isUploading, setUploadCount]);
}
