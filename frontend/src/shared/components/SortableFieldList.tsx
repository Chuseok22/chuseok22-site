"use client";

import { ActionIcon, Badge, Button, UnstyledButton } from "@mantine/core";
import { IconChevronDown, IconPlus, IconTrash } from "@tabler/icons-react";
import { type ReactNode, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { type Control, type FieldArray, type FieldArrayPath, type FieldValues, useFieldArray, type UseFieldArrayAppend } from "react-hook-form";
import { wideField } from "./AdminForm";
import styles from "./SortableFieldList.module.scss";
import { SortableRows } from "./SortableRows";

export interface FieldRowDescription {
  title: string;
  // 저장을 막는 입력의 이름. 접힌 줄에도 보인다
  problems: readonly string[];
}

interface SortableFieldListProps<Values extends FieldValues, Name extends FieldArrayPath<Values>> {
  control: Control<Values>;
  name: Name;
  // "항목"이면 "항목 1", "항목 추가"처럼 쓴다
  label: string;
  emptyRow: FieldArray<Values, Name>;
  // 줄 하나의 입력. 이름은 `${name}.${index}.필드`로 등록한다
  children: (index: number) => ReactNode;
  // 넘기면 줄을 접을 수 있다. 입력이 많은 줄에 쓴다
  describeRow?: (index: number) => FieldRowDescription;
  // 빈 줄 추가 말고 다른 방법으로 줄을 더할 때 쓴다. 추가 버튼 위에 놓인다
  renderAppender?: (append: UseFieldArrayAppend<Values, Name>) => ReactNode;
  // 이만큼 차면 더 넣지 못한다
  maxRows?: number;
}

// 폼 안에서 줄을 더하고 지우고 순서를 바꾼다. 폼을 저장할 때 통째로 저장된다
export function SortableFieldList<Values extends FieldValues, Name extends FieldArrayPath<Values>>({
  control,
  name,
  label,
  emptyRow,
  children,
  describeRow,
  renderAppender,
  maxRows = Infinity,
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
        {(_, index, handle) => {
          const rowLabel = `${label} ${index + 1}`;
          const removeButton = (
            <ActionIcon aria-label={`${rowLabel} 삭제`} onClick={() => removeRow(index)}>
              <IconTrash />
            </ActionIcon>
          );
          return describeRow ? (
            <CollapsibleRow
              label={rowLabel}
              description={describeRow(index)}
              isOnlyRow={fields.length === 1}
              handle={handle}
              removeButton={removeButton}
            >
              {children(index)}
            </CollapsibleRow>
          ) : (
            <div className={styles.row}>
              <div className={styles.head}>
                {handle}
                <p className={styles.label}>{rowLabel}</p>
                {removeButton}
              </div>
              <div className={styles.fields}>{children(index)}</div>
            </div>
          );
        }}
      </SortableRows>
      {renderAppender?.(append)}
      <Button
        ref={addButton}
        variant="default"
        leftSection={<IconPlus />}
        className={styles.add}
        disabled={fields.length >= maxRows}
        onClick={() => append(emptyRow)}
      >
        {label} 추가
      </Button>
    </fieldset>
  );
}

interface CollapsibleRowProps {
  label: string;
  description: FieldRowDescription;
  isOnlyRow: boolean;
  handle: ReactNode;
  removeButton: ReactNode;
  children: ReactNode;
}

// 처음에는 접혀 있고, 새로 더했거나 고칠 것이 있거나 하나뿐인 줄만 펼쳐 둔다
function CollapsibleRow({ label, description: { title, problems }, isOnlyRow, handle, removeButton, children }: CollapsibleRowProps) {
  const fieldsId = useId();
  const [isOpen, setIsOpen] = useState(isOnlyRow || problems.length > 0);

  return (
    <div className={styles.row}>
      <div className={styles.head}>
        {handle}
        <UnstyledButton
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={fieldsId}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={styles.toggleText}>
            <span className={styles.label}>{label}</span>
            {title ? <span className={styles.rowTitle}>{title}</span> : null}
            {problems.length > 0 ? <Badge variant="outline">확인 필요: {problems.join(", ")}</Badge> : null}
          </span>
          <IconChevronDown className={styles.chevron} aria-hidden="true" />
        </UnstyledButton>
        {removeButton}
      </div>
      <div
        id={fieldsId}
        className={styles.fields}
        hidden={!isOpen}
        // 브라우저는 숨은 입력을 가리킬 수 없어 저장이 말없이 막힌다. 안내를 띄우기 전에 펼친다
        onInvalidCapture={() => flushSync(() => setIsOpen(true))}
      >
        {children}
      </div>
    </div>
  );
}
