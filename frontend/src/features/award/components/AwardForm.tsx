"use client";

import { Textarea, TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { runAction } from "@/shared/lib/runAction";
import { createAward, updateAward } from "../api/actions";
import { awardAdminPath, type AwardFormValues, awardMaxLengths, toAwardRequest } from "../model/awardForm";
import { AwardYearGroup } from "./AwardYearGroup";

export function AwardForm({ id, initialValues }: { id?: string; initialValues: AwardFormValues }) {
  const router = useRouter();
  const { control, register, handleSubmit, reset, setValue, formState } = useForm<AwardFormValues>({
    defaultValues: initialValues,
  });
  const { year, ...item } = toAwardRequest(useWatch({ control, compute: (values) => values }));
  const field = (name: keyof typeof awardMaxLengths) => ({ ...register(name), maxLength: awardMaxLengths[name] });

  const save = handleSubmit(async (values) => {
    const saved = toAwardRequest(values);
    // 저장될 표기를 입력 칸에서도 보게 한다
    setValue("year", saved.year, { shouldDirty: true });
    setValue("date", saved.date, { shouldDirty: true });
    if (!(await runAction(() => (id ? updateAward(id, saved) : createAward(saved))))) return;
    // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
    reset(saved, { keepValues: true });
    // 같은 화면에 남으면 다시 저장할 때 항목이 하나 더 생긴다
    if (!id) router.replace(awardAdminPath);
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
