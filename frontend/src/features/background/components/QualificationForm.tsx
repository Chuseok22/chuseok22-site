"use client";

import { TextInput } from "@mantine/core";
import { useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection } from "@/shared/components/AdminForm";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import { createQualification, updateQualification } from "../api/actions";
import { backgroundAdminPath, type QualificationFormValues, qualificationMaxLength } from "../model/backgroundForm";
import { QualificationEntry } from "./QualificationEntry";

export function QualificationForm({ id, initialValues }: { id?: string; initialValues: QualificationFormValues }) {
  const { control, register, handleSubmit, reset, formState } = useForm<QualificationFormValues>({ defaultValues: initialValues });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(
    useSaveEntry({ id, listPath: backgroundAdminPath, reset, onCreate: createQualification, onUpdate: updateQualification }),
  );

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<QualificationEntry {...draft} />}
    >
      <AdminFormSection title="내용">
        <TextInput label="이름" required placeholder="SQLD" maxLength={qualificationMaxLength.name} {...register("name")} />
        <TextInput
          label="설명"
          required
          placeholder="SQL 개발자"
          maxLength={qualificationMaxLength.description}
          {...register("description")}
        />
        <TextInput label="발급 기관" required maxLength={qualificationMaxLength.issuer} {...register("issuer")} />
        <TextInput label="취득일" required placeholder="2026.03.27" maxLength={qualificationMaxLength.date} {...register("date")} />
      </AdminFormSection>
    </AdminForm>
  );
}
