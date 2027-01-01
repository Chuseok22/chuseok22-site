"use client";

import { TextInput } from "@mantine/core";
import { useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { SortableFieldList } from "@/shared/components/SortableFieldList";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import { createRecordGroup, updateRecordGroup } from "../api/actions";
import { backgroundAdminPath, emptyRecordRow, type RecordGroupFormValues, recordGroupMaxLength } from "../model/backgroundForm";
import { RecordGroupEntry } from "./RecordGroupEntry";

export function RecordGroupForm({ id, initialValues }: { id?: string; initialValues: RecordGroupFormValues }) {
  const { control, register, handleSubmit, reset, formState } = useForm<RecordGroupFormValues>({ defaultValues: initialValues });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(
    useSaveEntry({ id, listPath: backgroundAdminPath, reset, onCreate: createRecordGroup, onUpdate: updateRecordGroup }),
  );

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<RecordGroupEntry title={draft.title} rows={draft.rows} />}
    >
      <AdminFormSection title="묶음">
        <TextInput
          label="묶음 제목"
          required
          className={wideField}
          maxLength={recordGroupMaxLength.title}
          {...register("title")}
        />
      </AdminFormSection>
      <AdminFormSection title="항목" description="이 순서대로 보입니다. 왼쪽 손잡이를 끌어 순서를 바꿉니다.">
        <SortableFieldList control={control} name="rows" label="항목" emptyRow={emptyRecordRow}>
          {(index) => (
            <>
              <TextInput
                label="기간"
                required
                placeholder="2022.03 — 현재"
                maxLength={recordGroupMaxLength.period}
                {...register(`rows.${index}.period`)}
              />
              <TextInput label="제목" required maxLength={recordGroupMaxLength.rowTitle} {...register(`rows.${index}.title`)} />
              <TextInput
                label="설명"
                className={wideField}
                maxLength={recordGroupMaxLength.description}
                {...register(`rows.${index}.description`)}
              />
            </>
          )}
        </SortableFieldList>
      </AdminFormSection>
    </AdminForm>
  );
}
