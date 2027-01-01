"use client";

import { Button, Paper, Text, Title } from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import { runAction } from "@/shared/lib/runAction";
import { useUnsavedChanges } from "@/shared/lib/unsavedChanges";
import { saveTimelineAsOf } from "../api/actions";
import type { YearMonth } from "../model/yearMonth";
import { MonthField } from "./MonthField";
import styles from "./TimelineAsOfForm.module.scss";

export function TimelineAsOfForm({ initialAsOf }: { initialAsOf: YearMonth | null }) {
  const { control, handleSubmit, reset, formState } = useForm<{ asOf: YearMonth | null }>({ defaultValues: { asOf: initialAsOf } });
  useUnsavedChanges(formState.isDirty, () => reset());

  const save = handleSubmit(async ({ asOf }) => {
    if (asOf && (await runAction(() => saveTimelineAsOf(asOf)))) reset({ asOf }, { keepValues: true });
  });

  return (
    <Paper component="form" withBorder className={styles.card} onSubmit={save}>
      <header>
        <Title order={2}>기준 달</Title>
        <Text size="sm" c="dimmed">
          진행 중인 항목의 막대가 이 달까지 그려집니다.
        </Text>
      </header>
      <div className={styles.controls}>
        <Controller
          control={control}
          name="asOf"
          render={({ field: { ref, value, onChange } }) => <MonthField ref={ref} label="연도와 달" value={value} onChange={onChange} />}
        />
        <Button type="submit" disabled={!formState.isDirty} loading={formState.isSubmitting}>
          저장
        </Button>
      </div>
    </Paper>
  );
}
