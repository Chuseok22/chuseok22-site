"use client";

import { Checkbox, NativeSelect, TextInput } from "@mantine/core";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import { createTimelineItem, updateTimelineItem } from "../api/actions";
import { findEndProblem, timelineAdminPath, type TimelineFormValues, timelineTextMaxLength } from "../model/timelineForm";
import { categoryNames } from "../model/types";
import { MonthField } from "./MonthField";
import { TimelinePreview } from "./TimelinePreview";

const categoryOptions = Object.entries(categoryNames).map(([value, label]) => ({ value, label }));
const tierOptions = [
  { value: "major", label: "주요 활동과 전체 이력" },
  { value: "all", label: "전체 이력에만" },
];

export function TimelineForm({ id, initialValues }: { id?: string; initialValues: TimelineFormValues }) {
  const { control, register, handleSubmit, reset, formState } = useForm<TimelineFormValues>({ defaultValues: initialValues });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(
    useSaveEntry({ id, listPath: timelineAdminPath, reset, onCreate: createTimelineItem, onUpdate: updateTimelineItem }),
  );

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<TimelinePreview item={draft} />}
    >
      <AdminFormSection title="내용">
        <TextInput label="이름" required className={wideField} maxLength={timelineTextMaxLength} {...register("label")} />
        <NativeSelect size="md" label="분류" data={categoryOptions} {...register("category")} />
        <NativeSelect size="md" label="보이는 범위" data={tierOptions} {...register("tier")} />
      </AdminFormSection>
      <AdminFormSection title="기간" description="달은 막대의 위치와 순서를 정하고, 기간 문구는 화면에 그대로 보입니다.">
        <Controller
          control={control}
          name="start"
          rules={{ validate: (start) => start !== null || "시작하는 달을 골라 주세요" }}
          render={({ field: { ref, value, onChange }, fieldState }) => (
            <MonthField ref={ref} label="시작하는 달" withAsterisk value={value} onChange={onChange} error={fieldState.error?.message} />
          )}
        />
        <Controller
          control={control}
          name="end"
          rules={{ validate: (end, { start }) => findEndProblem(start, end) }}
          render={({ field: { ref, value, onChange }, fieldState }) => (
            <div>
              <MonthField
                ref={ref}
                label="끝나는 달"
                withAsterisk
                value={value === "ongoing" ? null : value}
                onChange={onChange}
                placeholder={value === "ongoing" ? "진행 중" : undefined}
                disabled={value === "ongoing"}
                error={fieldState.error?.message}
              />
              <Checkbox
                size="md"
                mt="sm"
                label="진행 중"
                checked={value === "ongoing"}
                onChange={(event) => onChange(event.currentTarget.checked ? "ongoing" : null)}
              />
            </div>
          )}
        />
        <TextInput
          label="기간 문구"
          description="예: 2026.01 — 현재"
          required
          className={wideField}
          maxLength={timelineTextMaxLength}
          {...register("periodLabel")}
        />
      </AdminFormSection>
    </AdminForm>
  );
}
