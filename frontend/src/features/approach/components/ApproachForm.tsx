"use client";

import { TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { RichTextField } from "@/shared/components/RichTextField";
import { runAction } from "@/shared/lib/runAction";
import { createApproach, updateApproach } from "../api/actions";
import { approachAdminPath, type ApproachFormValues, approachTitleMaxLength } from "../model/approachForm";
import { ApproachEntry } from "./ApproachEntry";

export function ApproachForm({ id, initialValues }: { id?: string; initialValues: ApproachFormValues }) {
  const router = useRouter();
  const { control, register, handleSubmit, reset, formState } = useForm<ApproachFormValues>({ defaultValues: initialValues });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(async (values) => {
    if (!(await runAction(() => (id ? updateApproach(id, values) : createApproach(values))))) return;
    // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
    reset(values, { keepValues: true });
    // 같은 화면에 남으면 다시 저장할 때 항목이 하나 더 생긴다
    if (!id) router.replace(approachAdminPath);
  });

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
