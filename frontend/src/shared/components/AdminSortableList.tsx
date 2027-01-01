"use client";

import {
  type Announcements,
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  type UniqueIdentifier,
  useDndContext,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ActionIcon, Badge, Button, Paper, Text, Title } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconGripVertical, IconPencil, IconPlus, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import { startTransition, useId, useOptimistic } from "react";
import type { ActionResult } from "../lib/actionResult";
import { moveInGroups } from "../lib/moveInGroups";
import { runAction } from "../lib/runAction";
import styles from "./AdminSortableList.module.scss";

export interface AdminListItem {
  id: string;
  title: string;
  summary: string;
  // 공개 화면에서 모이는 묶음의 이름. 같은 묶음은 이어져 있어야 한다
  group?: string;
  // 정하면 값이 같은 항목끼리만 순서를 바꾼다. 같은 값은 이어져 있어야 하고, 혼자인 항목은 손잡이가 없다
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

  const sections = [...Map.groupBy(shownItems, ({ orderKey }) => orderKey ?? contextId)];

  const indexOf = (id: UniqueIdentifier) => shownItems.findIndex((item) => item.id === id);
  const moveItems = (from: UniqueIdentifier, to: UniqueIdentifier) => moveInGroups(shownItems, indexOf(from), indexOf(to));
  const describe = (id: UniqueIdentifier) => shownItems[indexOf(id)]?.title ?? "";
  const announcements: Announcements = {
    onDragStart: ({ active }) => `${describe(active.id)}을(를) 잡았습니다.`,
    onDragOver: ({ over }) => (over ? `${shownItems.length}개 중 ${indexOf(over.id) + 1}번째 자리입니다.` : undefined),
    onDragEnd: ({ active, over }) => {
      if (!over) return "제자리에 놓았습니다.";
      const position = moveItems(active.id, over.id).findIndex(({ id }) => id === active.id);
      return `${position + 1}번째 자리에 놓았습니다.`;
    },
    onDragCancel: () => "취소했습니다.",
  };

  const moveItem = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const moved = moveItems(active.id, over.id);
    // 묶음으로 모이면서 제자리로 돌아오면 저장할 것이 없다
    if (moved.every(({ id }, index) => id === shownItems[index]?.id)) return;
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
          <ul className={styles.rows}>
            {sections.map(([sectionId, sectionItems]) => (
              <SortableContext key={sectionId} id={sectionId} items={sectionItems.map(({ id }) => id)} strategy={verticalListSortingStrategy}>
                {sectionItems.map((item) => (
                  <SortableRow
                    key={item.id}
                    item={item}
                    sectionId={sectionId}
                    startsGroup={item.group !== undefined && item.group !== shownItems[indexOf(item.id) - 1]?.group}
                    isFixed={item.orderKey !== undefined && sectionItems.length === 1}
                    editHref={`${basePath}/${item.id}`}
                    onDelete={() => confirmDelete(item)}
                  />
                ))}
              </SortableContext>
            ))}
          </ul>
        </DndContext>
      )}
    </Paper>
  );
}

interface SortableRowProps {
  item: AdminListItem;
  sectionId: string;
  startsGroup: boolean;
  isFixed: boolean;
  editHref: string;
  onDelete: () => void;
}

function SortableRow({ item, sectionId, startsGroup, isFixed, editHref, onDelete }: SortableRowProps) {
  const { active } = useDndContext();
  const isOtherSectionMoving = active !== null && active.data.current?.sortable.containerId !== sectionId;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
    disabled: { draggable: isFixed, droppable: isOtherSectionMoving },
    attributes: { roleDescription: "순서를 바꿀 수 있는 항목" },
  });

  return (
    <li
      ref={setNodeRef}
      className={isDragging ? `${styles.row} ${styles.dragging}` : styles.row}
      // 세로로만 움직여 좁은 화면에서 옆으로 넘치지 않게 한다
      style={{ transform: transform ? `translateY(${transform.y}px)` : undefined, transition }}
    >
      {startsGroup ? <p className={styles.group}>{item.group}</p> : null}
      {isFixed ? (
        <span className={styles.handlePlace} />
      ) : (
        <ActionIcon
          ref={setActivatorNodeRef}
          className={styles.handle}
          aria-label={`${item.title} 순서 바꾸기`}
          {...attributes}
          {...listeners}
        >
          <IconGripVertical />
        </ActionIcon>
      )}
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
