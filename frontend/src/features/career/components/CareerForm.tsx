"use client";

import { Textarea, TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { type Control, Controller, useForm, type UseFormRegister, useWatch } from "react-hook-form";
import { AccordionRowFields } from "@/shared/components/AccordionRowFields";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { RichTextField } from "@/shared/components/RichTextField";
import { SortableFieldList } from "@/shared/components/SortableFieldList";
import { emptyAccordionRow } from "@/shared/lib/accordionRow";
import { runAction } from "@/shared/lib/runAction";
import { createCareer, updateCareer } from "../api/actions";
import {
  careerAdminPath,
  careerFeatureMaxLength,
  type CareerFormValues,
  careerMaxLength,
  emptyCareerFeature,
  emptyCareerStat,
  findFeatureProblems,
} from "../model/careerForm";
import { CareerEntry } from "./CareerEntry";
import styles from "./CareerForm.module.scss";

export function CareerForm({ id, initialValues }: { id?: string; initialValues: CareerFormValues }) {
  const router = useRouter();
  const { control, register, handleSubmit, reset, getValues, formState } = useForm<CareerFormValues>({
    defaultValues: initialValues,
  });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(async (values) => {
    if (!(await runAction(() => (id ? updateCareer(id, values) : createCareer(values))))) return;
    // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
    reset(values, { keepValues: true });
    // 같은 화면에 남으면 다시 저장할 때 경력이 하나 더 생긴다
    if (!id) router.replace(careerAdminPath);
  });

  const describeFeature = (index: number) => {
    const feature = getValues(`features.${index}`);
    return { title: feature.title, problems: findFeatureProblems(feature) };
  };

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={
        <div className={styles.preview}>
          <CareerEntry entry={draft} isCompact />
        </div>
      }
    >
      <AdminFormSection title="기관">
        <TextInput label="기관 이름" required maxLength={careerMaxLength.organization} {...register("organization")} />
        <TextInput label="역할" required maxLength={careerMaxLength.role} {...register("role")} />
        <TextInput label="소속" required maxLength={careerMaxLength.employer} {...register("employer")} />
        <TextInput
          label="기간"
          required
          placeholder="2026.01 — 현재"
          maxLength={careerMaxLength.period}
          {...register("period")}
        />
      </AdminFormSection>
      <AdminFormSection title="한 일" description="이 순서대로 보입니다. 제목을 누르면 접고 펼칩니다.">
        <SortableFieldList
          control={control}
          name="features"
          label="한 일"
          emptyRow={emptyCareerFeature}
          describeRow={describeFeature}
        >
          {(index) => <CareerFeatureFields control={control} register={register} index={index} />}
        </SortableFieldList>
      </AdminFormSection>
    </AdminForm>
  );
}

interface CareerFeatureFieldsProps {
  control: Control<CareerFormValues>;
  register: UseFormRegister<CareerFormValues>;
  index: number;
}

function CareerFeatureFields({ control, register, index }: CareerFeatureFieldsProps) {
  const feature = `features.${index}` as const;

  return (
    <>
      <Textarea
        label="제목"
        description="줄을 바꾸면 공개 화면에서도 바뀝니다"
        required
        autosize
        minRows={2}
        className={wideField}
        maxLength={careerFeatureMaxLength.title}
        {...register(`${feature}.title`)}
      />
      <Controller
        control={control}
        name={`${feature}.body`}
        render={({ field }) => <RichTextField label="본문" className={wideField} value={field.value} onChange={field.onChange} />}
      />
      <TextInput
        label="숫자 묶음의 제목"
        description="숫자가 없으면 보이지 않습니다"
        placeholder="운영 규모"
        className={wideField}
        maxLength={careerFeatureMaxLength.statsTitle}
        {...register(`${feature}.statsTitle`)}
      />
      <SortableFieldList control={control} name={`${feature}.stats`} label="숫자" emptyRow={emptyCareerStat}>
        {(row) => (
          <>
            <TextInput
              label="값"
              required
              placeholder="~4,000"
              maxLength={careerFeatureMaxLength.statValue}
              {...register(`${feature}.stats.${row}.value`)}
            />
            <TextInput
              label="이름"
              required
              placeholder="DAU"
              maxLength={careerFeatureMaxLength.statLabel}
              {...register(`${feature}.stats.${row}.label`)}
            />
          </>
        )}
      </SortableFieldList>
      <SortableFieldList control={control} name={`${feature}.rows`} label="펼침 항목" emptyRow={emptyAccordionRow}>
        {(row) => <AccordionRowFields register={(field) => register(`${feature}.rows.${row}.${field}`)} />}
      </SortableFieldList>
    </>
  );
}
