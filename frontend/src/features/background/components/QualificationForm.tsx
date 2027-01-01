"use client";

import { TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection } from "@/shared/components/AdminForm";
import { runAction } from "@/shared/lib/runAction";
import { createQualification, updateQualification } from "../api/actions";
import { backgroundAdminPath, type QualificationFormValues, qualificationMaxLength } from "../model/backgroundForm";
import { QualificationEntry } from "./QualificationEntry";

export function QualificationForm({ id, initialValues }: { id?: string; initialValues: QualificationFormValues }) {
  const router = useRouter();
  const { control, register, handleSubmit, reset, formState } = useForm<QualificationFormValues>({ defaultValues: initialValues });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(async (values) => {
    if (!(await runAction(() => (id ? updateQualification(id, values) : createQualification(values))))) return;
    // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
    reset(values, { keepValues: true });
    // 같은 화면에 남으면 다시 저장할 때 자격이 하나 더 생긴다
    if (!id) router.replace(backgroundAdminPath);
  });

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
