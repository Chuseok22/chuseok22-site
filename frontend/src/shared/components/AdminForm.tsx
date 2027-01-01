"use client";

import { type FormEventHandler, type ReactNode, useEffect } from "react";
import { Button } from "./Button";
import styles from "./AdminForm.module.scss";

interface AdminFormProps {
  isDirty: boolean;
  isSaving: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
}

// 관리자 편집 폼의 틀. 저장 줄은 길게 스크롤해도 아래에 붙어 있다
export function AdminForm({ isDirty, isSaving, onSubmit, children }: AdminFormProps) {
  useEffect(() => {
    if (!isDirty) return;
    const confirmLeave = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", confirmLeave);
    return () => window.removeEventListener("beforeunload", confirmLeave);
  }, [isDirty]);

  return (
    <form onSubmit={onSubmit}>
      {children}
      <div className={styles.saveBar}>
        <span>{isDirty ? "저장하지 않은 변경이 있습니다" : ""}</span>
        <Button type="submit" disabled={!isDirty || isSaving}>
          {isSaving ? "저장 중" : "저장"}
        </Button>
      </div>
    </form>
  );
}
