"use client";

import {
  type Announcements,
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  type UniqueIdentifier,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ActionIcon, Badge, Button, Paper, Text, Title } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconGripVertical, IconPencil, IconPlus, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import { startTransition, useId, useOptimistic } from "react";
import type { ActionResult } from "../lib/actionResult";
import { runAction } from "../lib/runAction";
import styles from "./AdminSortableList.module.scss";

export interface AdminListItem {
  id: string;
  title: string;
  summary: string;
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

const instructions = "스페이스나 엔터로 잡고, 위아래 화살표로 옮긴 뒤, 다시 스페이스나 엔터로 놓습니다. 취소는 Esc입니다.";

// 놓으면 바로 저장하는 목록. 저장에 실패하면 서버가 준 순서로 돌아간다
export function AdminSortableList({ title, items, basePath, emptyMessage, onSaveOrder, onDelete }: AdminSortableListProps) {
  const contextId = useId();
  const titleId = useId();
  const [shownItems, showItems] = useOptimistic(items);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const indexOf = (id: UniqueIdentifier) => shownItems.findIndex((item) => item.id === id);
  const describe = (id: UniqueIdentifier) => shownItems[indexOf(id)]?.title ?? "";
  const announcements: Announcements = {
    onDragStart: ({ active }) => `${describe(active.id)}을(를) 잡았습니다.`,
    onDragOver: ({ over }) => (over ? `${shownItems.length}개 중 ${indexOf(over.id) + 1}번째 자리입니다.` : undefined),
    onDragEnd: ({ over }) => (over ? `${indexOf(over.id) + 1}번째 자리에 놓았습니다.` : "제자리에 놓았습니다."),
    onDragCancel: () => "취소했습니다.",
  };

  const moveItem = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const moved = arrayMove([...shownItems], indexOf(active.id), indexOf(over.id));
    startTransition(async () => {
      showItems(moved);
      await runAction(() => onSaveOrder(moved.map(({ id }) => id)));
    });
  };

  const confirmDelete = (item: AdminListItem) =>
    modals.openConfirmModal({
      title: "지울까요?",
      children: `"${item.title}"을(를) 지웁니다. 되돌릴 수 없습니다.`,
      labels: { confirm: "지우기", cancel: "취소" },
      onConfirm: () => runAction(() => onDelete(item.id)),
    });

  return (
    <Paper component="section" withBorder className={styles.card} aria-labelledby={titleId}>
      <header className={styles.head}>
        <Title order={2} id={titleId}>
          {title}
        </Title>
        <Badge variant="light">{shownItems.length}</Badge>
        <Button component={Link} href={`${basePath}/new`} leftSection={<IconPlus />} className={styles.add}>
          추가
        </Button>
      </header>
      {shownItems.length === 0 ? (
        <Text c="dimmed" className={styles.empty}>
          {emptyMessage}
        </Text>
      ) : (
        <DndContext
          id={contextId}
          sensors={sensors}
          collisionDetection={closestCenter}
          accessibility={{ announcements, screenReaderInstructions: { draggable: instructions } }}
          onDragEnd={moveItem}
        >
          <SortableContext items={shownItems.map(({ id }) => id)} strategy={verticalListSortingStrategy}>
            <ul className={styles.rows}>
              {shownItems.map((item) => (
                <SortableRow key={item.id} item={item} editHref={`${basePath}/${item.id}`} onDelete={() => confirmDelete(item)} />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      )}
    </Paper>
  );
}

function SortableRow({ item, editHref, onDelete }: { item: AdminListItem; editHref: string; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
    attributes: { roleDescription: "순서를 바꿀 수 있는 항목" },
  });

  return (
    <li
      ref={setNodeRef}
      className={isDragging ? `${styles.row} ${styles.dragging}` : styles.row}
      // 세로로만 움직여 좁은 화면에서 옆으로 넘치지 않게 한다
      style={{ transform: transform ? `translateY(${transform.y}px)` : undefined, transition }}
    >
      <ActionIcon
        ref={setActivatorNodeRef}
        className={styles.handle}
        aria-label={`${item.title} 순서 바꾸기`}
        {...attributes}
        {...listeners}
      >
        <IconGripVertical />
      </ActionIcon>
      <div className={styles.text}>
        <p className={styles.title}>{item.title}</p>
        <p className={styles.summary}>{item.summary}</p>
      </div>
      <ActionIcon component={Link} href={editHref} aria-label={`${item.title} 수정`}>
        <IconPencil />
      </ActionIcon>
      <ActionIcon aria-label={`${item.title} 삭제`} onClick={onDelete}>
        <IconTrash />
      </ActionIcon>
    </li>
  );
}
