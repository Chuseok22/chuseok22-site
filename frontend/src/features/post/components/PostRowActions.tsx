"use client";

import { ActionIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconExternalLink, IconPencil, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import { runAction } from "@/shared/lib/runAction";
import { deletePost } from "../api/actions";
import { newPostLinkId, postAdminPath } from "../model/postForm";
import { toPostPath } from "../model/postPath";
import type { AdminPostSummary } from "../model/types";
import styles from "./PostRowActions.module.scss";

export function PostRowActions({ post: { id, slug, title, status } }: { post: AdminPostSummary }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const remove = async () => {
    setIsDeleting(true);
    const isDeleted = await runAction(() => deletePost(id));
    setIsDeleting(false);
    // 누른 버튼이 사라져도 키보드 위치를 잃지 않게 한다
    if (isDeleted) document.getElementById(newPostLinkId)?.focus();
  };

  const confirmRemove = () =>
    modals.openConfirmModal({
      title: "글을 지울까요?",
      children: `"${title}"을(를) 지웁니다. 되돌릴 수 없습니다. 공개 화면에서만 감추려면 글을 열어 감추기를 눌러 주세요.`,
      labels: { confirm: "지우기", cancel: "취소" },
      onConfirm: remove,
    });

  return (
    <div className={styles.actions}>
      {status === "published" ? (
        <ActionIcon component="a" href={toPostPath(slug)} target="_blank" rel="noopener" aria-label={`${title} 공개 화면 열기`}>
          <IconExternalLink />
        </ActionIcon>
      ) : null}
      <ActionIcon component={Link} href={`${postAdminPath}/${id}`} aria-label={`${title} 수정`}>
        <IconPencil />
      </ActionIcon>
      <ActionIcon aria-label={`${title} 삭제`} loading={isDeleting} onClick={confirmRemove}>
        <IconTrash />
      </ActionIcon>
    </div>
  );
}
