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
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ActionIcon } from "@mantine/core";
import { IconGripVertical } from "@tabler/icons-react";
import { type ReactNode, useId } from "react";
import styles from "./SortableRows.module.scss";

interface SortableRowsProps<Item extends { id: string }> {
  items: readonly Item[];
  // 손잡이 이름과 화면 낭독기 안내에서 항목을 부르는 말
  describe: (item: Item, index: number) => string;
  // 정하면 값이 같은 항목끼리만 순서를 바꾼다. 같은 값은 이어져 있어야 하고, 혼자인 항목은 손잡이가 없다
  orderKeyOf?: (item: Item) => string | undefined;
  // 놓은 뒤의 배열. 기본은 놓은 자리로 옮기기만 한다
  move?: (items: readonly Item[], from: number, to: number) => Item[];
  onMove: (moved: Item[], from: number, to: number) => void;
  children: (item: Item, index: number, handle: ReactNode) => ReactNode;
}

const instructions = "스페이스나 엔터로 잡고, 위아래 화살표로 옮긴 뒤, 다시 스페이스나 엔터로 놓습니다. 취소는 Esc입니다.";

// 손잡이를 끌거나 키보드로 순서를 바꾸는 줄 묶음. 줄의 모양과 저장 방식은 부르는 쪽이 정한다
export function SortableRows<Item extends { id: string }>({
  items,
  describe,
  orderKeyOf,
  move = (current, from, to) => arrayMove([...current], from, to),
  onMove,
  children,
}: SortableRowsProps<Item>) {
  const contextId = useId();
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const sections = [...Map.groupBy(items, (item) => orderKeyOf?.(item) ?? contextId)];

  const indexOf = (id: UniqueIdentifier) => items.findIndex((item) => item.id === id);
  const describeId = (id: UniqueIdentifier) => {
    const index = indexOf(id);
    return index < 0 ? "" : describe(items[index], index);
  };
  const announcements: Announcements = {
    onDragStart: ({ active }) => `${describeId(active.id)}을(를) 잡았습니다.`,
    onDragOver: ({ over }) => (over ? `${items.length}개 중 ${indexOf(over.id) + 1}번째 자리입니다.` : undefined),
    onDragEnd: ({ active, over }) => {
      if (!over) return "제자리에 놓았습니다.";
      const position = move(items, indexOf(active.id), indexOf(over.id)).findIndex(({ id }) => id === active.id);
      return `${position + 1}번째 자리에 놓았습니다.`;
    },
    onDragCancel: () => "취소했습니다.",
  };

  const moveItem = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = indexOf(active.id);
    const to = indexOf(over.id);
    const moved = move(items, from, to);
    // 제자리로 돌아온 이동은 알릴 것이 없다
    if (moved.every(({ id }, index) => id === items[index]?.id)) return;
    onMove(moved, from, to);
  };

  return (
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
            {sectionItems.map((item) => {
              const index = indexOf(item.id);
              const isFixed = sectionId !== contextId && sectionItems.length === 1;
              return (
                <SortableRow key={item.id} id={item.id} label={describe(item, index)} sectionId={sectionId} isFixed={isFixed}>
                  {(handle) => children(item, index, handle)}
                </SortableRow>
              );
            })}
          </SortableContext>
        ))}
      </ul>
    </DndContext>
  );
}

interface SortableRowProps {
  id: string;
  label: string;
  sectionId: string;
  isFixed: boolean;
  children: (handle: ReactNode) => ReactNode;
}

function SortableRow({ id, label, sectionId, isFixed, children }: SortableRowProps) {
  const { active } = useDndContext();
  const isOtherSectionMoving = active !== null && active.data.current?.sortable.containerId !== sectionId;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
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
      {children(
        isFixed ? (
          <span className={styles.handlePlace} />
        ) : (
          <ActionIcon
            ref={setActivatorNodeRef}
            className={styles.handle}
            aria-label={`${label} 순서 바꾸기`}
            {...attributes}
            {...listeners}
          >
            <IconGripVertical />
          </ActionIcon>
        ),
      )}
    </li>
  );
}
