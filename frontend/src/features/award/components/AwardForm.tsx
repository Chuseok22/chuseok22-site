"use client";

import { Textarea, TextInput } from "@mantine/core";
import { useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import { createAward, updateAward } from "../api/actions";
import { awardAdminPath, type AwardFormValues, awardMaxLengths, toAwardRequest } from "../model/awardForm";
import { AwardYearGroup } from "./AwardYearGroup";

export function AwardForm({ id, initialValues }: { id?: string; initialValues: AwardFormValues }) {
  const { control, register, handleSubmit, reset, setValue, formState } = useForm<AwardFormValues>({
    defaultValues: initialValues,
  });
  const { year, ...item } = toAwardRequest(useWatch({ control, compute: (values) => values }));
  const field = (name: keyof typeof awardMaxLengths) => ({ ...register(name), maxLength: awardMaxLengths[name] });

  const saveEntry = useSaveEntry({ id, listPath: awardAdminPath, reset, onCreate: createAward, onUpdate: updateAward });
  const save = handleSubmit((values) => {
    const saved = toAwardRequest(values);
    // 저장될 표기를 입력 칸에서도 보게 한다
    setValue("year", saved.year, { shouldDirty: true });
    setValue("date", saved.date, { shouldDirty: true });
    return saveEntry(saved);
  });

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<AwardYearGroup year={year} items={[{ id: id ?? "new", ...item }]} />}
    >
      <AdminFormSection title="수상">
        <TextInput label="제목" required className={wideField} {...field("title")} />
        <Textarea label="설명" required autosize minRows={2} className={wideField} {...field("description")} />
        <TextInput label="수여 기관" required className={wideField} {...field("source")} />
      </AdminFormSection>
      <AdminFormSection title="시기" description="하이픈(-)으로 써도 저장할 때 공개 화면의 표기로 바뀝니다.">
        <TextInput label="연도 묶음" required description="2026 또는 2022-23" {...register("year")} />
        <TextInput label="날짜" required description="2026.11 또는 2022.03 - 2023.06" {...register("date")} />
      </AdminFormSection>
    </AdminForm>
  );
}
