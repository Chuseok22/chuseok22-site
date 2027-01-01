"use client";

import { ActionIcon, Badge, Button, Paper, Text, Title } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconPencil, IconPlus, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import { startTransition, useId, useOptimistic, useRef } from "react";
import type { ActionResult } from "../lib/actionResult";
import { moveInGroups } from "../lib/moveInGroups";
import { runAction } from "../lib/runAction";
import styles from "./AdminSortableList.module.scss";
import { SortableRows } from "./SortableRows";

export interface AdminListItem {
  id: string;
  title: string;
  summary: string;
  // 공개 화면에서 모이는 묶음의 이름. 같은 묶음은 이어져 있어야 한다
  group?: string;
  // 정하면 값이 같은 항목끼리만 순서를 바꾼다
  orderKey?: string;
}

interface AdminSortableListProps {
  title: string;
  items: readonly AdminListItem[];
  // 추가는 `${basePath}/new`, 수정은 `${basePath}/<id>` 화면으로 간다
  basePath: string;
  emptyMessage: string;
  onSaveOrder: (ids: string[]) => Promise<ActionResult>;
  onDelete: (id: string) => Promise<ActionResult>;
}

// 놓으면 바로 저장하는 목록. 저장에 실패하면 서버가 준 순서로 돌아간다
export function AdminSortableList({ title, items, basePath, emptyMessage, onSaveOrder, onDelete }: AdminSortableListProps) {
  const titleId = useId();
  const addLink = useRef<HTMLAnchorElement>(null);
  const [shownItems, showItems] = useOptimistic(items);

  const moveItem = (moved: AdminListItem[]) =>
    startTransition(async () => {
      showItems(moved);
      await runAction(() => onSaveOrder(moved.map(({ id }) => id)));
    });

  const deleteItem = async (id: string) => {
    // 누른 버튼이 사라져도 키보드 위치를 잃지 않게 한다
    if (await runAction(() => onDelete(id))) addLink.current?.focus();
  };

  const confirmDelete = (item: AdminListItem) =>
    modals.openConfirmModal({
      title: "지울까요?",
      children: `"${item.title}"을(를) 지웁니다. 되돌릴 수 없습니다.`,
      labels: { confirm: "지우기", cancel: "취소" },
      onConfirm: () => deleteItem(item.id),
    });

  return (
    <Paper component="section" withBorder className={styles.card} aria-labelledby={titleId}>
      <header className={styles.head}>
        <Title order={2} id={titleId}>
          {title}
        </Title>
        <Badge variant="light">{shownItems.length}</Badge>
        <Button ref={addLink} component={Link} href={`${basePath}/new`} leftSection={<IconPlus />} className={styles.add}>
          추가
        </Button>
      </header>
      {shownItems.length === 0 ? (
        <Text c="dimmed" className={styles.empty}>
          {emptyMessage}
        </Text>
      ) : (
        <SortableRows
          items={shownItems}
          describe={({ title: itemTitle }) => itemTitle}
          orderKeyOf={({ orderKey }) => orderKey}
          move={moveInGroups}
          onMove={moveItem}
        >
          {(item, index, handle) => (
            <>
              {item.group !== undefined && item.group !== shownItems[index - 1]?.group ? (
                <p className={styles.group}>{item.group}</p>
              ) : null}
              <div className={styles.row}>
                {handle}
                <div className={styles.text}>
                  <p className={styles.title}>{item.title}</p>
                  <p className={styles.summary}>{item.summary}</p>
                </div>
                <ActionIcon component={Link} href={`${basePath}/${item.id}`} aria-label={`${item.title} 수정`}>
                  <IconPencil />
                </ActionIcon>
                <ActionIcon aria-label={`${item.title} 삭제`} onClick={() => confirmDelete(item)}>
                  <IconTrash />
                </ActionIcon>
              </div>
            </>
          )}
        </SortableRows>
      )}
    </Paper>
  );
}
