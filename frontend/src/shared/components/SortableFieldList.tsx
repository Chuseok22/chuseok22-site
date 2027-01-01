"use client";

import { ActionIcon, Button } from "@mantine/core";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { type ReactNode, useRef } from "react";
import { type Control, type FieldArray, type FieldArrayPath, type FieldValues, useFieldArray, type UseFieldArrayAppend } from "react-hook-form";
import { wideField } from "./AdminForm";
import styles from "./SortableFieldList.module.scss";
import { SortableRows } from "./SortableRows";

interface SortableFieldListProps<Values extends FieldValues, Name extends FieldArrayPath<Values>> {
  control: Control<Values>;
  name: Name;
  // "항목"이면 "항목 1", "항목 추가"처럼 쓴다
  label: string;
  emptyRow: FieldArray<Values, Name>;
  // 줄 하나의 입력. 이름은 `${name}.${index}.필드`로 등록한다
  children: (index: number) => ReactNode;
  // 빈 줄 추가 말고 다른 방법으로 줄을 더할 때 쓴다. 추가 버튼 위에 놓인다
  renderAppender?: (append: UseFieldArrayAppend<Values, Name>) => ReactNode;
}

// 폼 안에서 줄을 더하고 지우고 순서를 바꾼다. 폼을 저장할 때 통째로 저장된다
export function SortableFieldList<Values extends FieldValues, Name extends FieldArrayPath<Values>>({
  control,
  name,
  label,
  emptyRow,
  children,
  renderAppender,
}: SortableFieldListProps<Values, Name>) {
  const { fields, append, remove, move } = useFieldArray({ control, name });
  const addButton = useRef<HTMLButtonElement>(null);

  const removeRow = (index: number) => {
    remove(index);
    // 누른 버튼이 사라져도 키보드 위치를 잃지 않게 한다
    addButton.current?.focus();
  };

  return (
    <fieldset className={`${styles.list} ${wideField}`} aria-label={label}>
      <SortableRows items={fields} describe={(_, index) => `${label} ${index + 1}`} onMove={(_, from, to) => move(from, to)}>
        {(_, index, handle) => (
          <div className={styles.row}>
            <div className={styles.head}>
              {handle}
              <p className={styles.label}>
                {label} {index + 1}
              </p>
              <ActionIcon aria-label={`${label} ${index + 1} 삭제`} onClick={() => removeRow(index)}>
                <IconTrash />
              </ActionIcon>
            </div>
            <div className={styles.fields}>{children(index)}</div>
          </div>
        )}
      </SortableRows>
      {renderAppender?.(append)}
      <Button ref={addButton} variant="default" leftSection={<IconPlus />} className={styles.add} onClick={() => append(emptyRow)}>
        {label} 추가
      </Button>
    </fieldset>
  );
}
