"use client";

import { Button, Paper, Text, Title } from "@mantine/core";
import { type FormEventHandler, type ReactNode, useState } from "react";
import { UploadGuardContext } from "../lib/uploadGuard";
import { useUnsavedChanges } from "../lib/unsavedChanges";
import styles from "./AdminForm.module.scss";

interface AdminFormProps {
  isDirty: boolean;
  isSaving: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onReset: () => void;
  // 넓은 화면에서는 폼 옆에, 좁은 화면에서는 아래에 놓인다
  preview?: ReactNode;
  // 미리보기에서 볼 것을 고르는 입력
  previewControl?: ReactNode;
  // 저장 방법이 여럿인 폼이 저장 버튼 대신 넣는다. 이미지를 올리는 동안에는 잠가야 한다
  renderActions?: (isUploading: boolean) => ReactNode;
  children: ReactNode;
}

// 관리자 편집 폼의 틀. 저장 막대는 길게 스크롤해도 아래에 붙어 있고, 저장하지 않고 떠나면 먼저 묻는다
export function AdminForm({ isDirty, isSaving, onSubmit, onReset, preview, previewControl, renderActions, children }: AdminFormProps) {
  useUnsavedChanges(isDirty, onReset);
  // 올리는 도중에 저장하면 새 이미지가 빠진 채 저장된다
  const [uploadCount, setUploadCount] = useState(0);
  const isUploading = uploadCount > 0;

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={preview ? `${styles.body} ${styles.withPreview}` : styles.body}>
        <div className={styles.sections}>
          <UploadGuardContext value={setUploadCount}>{children}</UploadGuardContext>
        </div>
        {preview ? (
          <Paper component="aside" withBorder className={styles.preview} aria-label="미리보기">
            <div className={styles.previewHead}>
              <p className={styles.previewLabel}>미리보기</p>
              {previewControl}
            </div>
            {/* 보기만 하는 화면이라 키보드와 보조 기술이 들어가지 않게 한다 */}
            <div className={styles.previewBody} inert>
              {preview}
            </div>
          </Paper>
        ) : null}
      </div>
      <div className={styles.saveBar}>
        <Text size="sm" c="dimmed" role="status" className={styles.saveStatus}>
          {isUploading ? "이미지를 올리는 중입니다" : isDirty ? "저장하지 않은 변경이 있습니다" : "모두 저장됨"}
        </Text>
        <Button variant="default" disabled={!isDirty || isSaving || isUploading} onClick={onReset}>
          되돌리기
        </Button>
        {renderActions?.(isUploading) ?? (
          <Button type="submit" disabled={!isDirty || isUploading} loading={isSaving}>
            저장
          </Button>
        )}
      </div>
    </form>
  );
}

interface AdminFormSectionProps {
  // 구역 바로 가기가 있는 폼만 넘긴다
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
}

// 폼을 주제별로 나누는 카드. 넓은 화면에서 두 칸이고, 한 줄을 다 쓰는 입력은 wideField를 붙인다
export function AdminFormSection({ id, title, description, children }: AdminFormSectionProps) {
  return (
    <Paper component="section" withBorder id={id} tabIndex={id ? -1 : undefined} className={styles.section}>
      <header>
        <Title order={2}>{title}</Title>
        {description ? (
          <Text size="sm" c="dimmed">
            {description}
          </Text>
        ) : null}
      </header>
      <div className={styles.fields}>{children}</div>
    </Paper>
  );
}

export const wideField = styles.wideField;
