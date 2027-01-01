"use client";

import { TextInput } from "@mantine/core";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { RichTextField } from "@/shared/components/RichTextField";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import { createApproach, updateApproach } from "../api/actions";
import { approachAdminPath, type ApproachFormValues, approachTitleMaxLength } from "../model/approachForm";
import { ApproachEntry } from "./ApproachEntry";

export function ApproachForm({ id, initialValues }: { id?: string; initialValues: ApproachFormValues }) {
  const { control, register, handleSubmit, reset, formState } = useForm<ApproachFormValues>({ defaultValues: initialValues });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(
    useSaveEntry({ id, listPath: approachAdminPath, reset, onCreate: createApproach, onUpdate: updateApproach }),
  );

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<ApproachEntry title={draft.title} body={draft.body} />}
    >
      <AdminFormSection title="내용">
        <TextInput label="제목" required className={wideField} maxLength={approachTitleMaxLength} {...register("title")} />
        <Controller
          control={control}
          name="body"
          render={({ field }) => <RichTextField label="본문" className={wideField} value={field.value} onChange={field.onChange} />}
        />
      </AdminFormSection>
    </AdminForm>
  );
}
