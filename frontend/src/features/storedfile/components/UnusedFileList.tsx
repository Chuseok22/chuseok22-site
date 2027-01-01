"use client";

import { Button, Paper, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import Image from "next/image";
import { useRef, useState } from "react";
import { runAction } from "@/shared/lib/runAction";
import { deleteFile } from "../api/deleteFile";
import type { UnusedFile } from "../model/types";
import styles from "./UnusedFileList.module.scss";

const dateFormat = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeZone: "Asia/Seoul" });
const numberFormat = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 });
const bytesPerKilobyte = 1024;
const bytesPerMegabyte = bytesPerKilobyte * 1024;

function formatSize(bytes: number): string {
  return bytes < bytesPerMegabyte
    ? `${numberFormat.format(bytes / bytesPerKilobyte)}KB`
    : `${numberFormat.format(bytes / bytesPerMegabyte)}MB`;
}

export function UnusedFileList({ files }: { files: readonly UnusedFile[] }) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);

  const remove = async (id: string) => {
    setDeletingId(id);
    const isDeleted = await runAction(() => deleteFile(id));
    setDeletingId(null);
    // 누른 버튼이 사라져도 키보드 위치를 잃지 않게 한다
    if (isDeleted) list.current?.focus();
  };

  const confirmRemove = ({ id }: UnusedFile, name: string) =>
    modals.openConfirmModal({
      title: "파일을 지울까요?",
      children: `${name} 파일을 지우면 되돌릴 수 없습니다.`,
      labels: { confirm: "지우기", cancel: "취소" },
      onConfirm: () => remove(id),
    });

  if (files.length === 0) {
    return (
      <Paper withBorder className={styles.empty}>
        <Text>쓰지 않는 파일이 없습니다</Text>
      </Paper>
    );
  }

  return (
    <ul ref={list} tabIndex={-1} className={styles.list} aria-label="쓰지 않는 파일">
      {files.map((file) => {
        const name = file.originalFilename ?? "이름 없음";
        return (
          <Paper key={file.id} component="li" withBorder className={styles.item}>
            <div className={styles.thumbnail}>
              <Image src={file.url} alt="" fill sizes="8rem" className={styles.image} />
            </div>
            <div className={styles.detail}>
              <p className={styles.name}>{name}</p>
              <Text size="sm" c="dimmed">
                {file.width}×{file.height}, {formatSize(file.sizeBytes)}, {dateFormat.format(new Date(file.createdAt))}
              </Text>
            </div>
            <Button
              variant="default"
              aria-label={`${name} 지우기`}
              loading={deletingId === file.id}
              disabled={deletingId !== null}
              onClick={() => confirmRemove(file, name)}
            >
              지우기
            </Button>
          </Paper>
        );
      })}
    </ul>
  );
}
