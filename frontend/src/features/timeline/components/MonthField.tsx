"use client";

import "dayjs/locale/ko";
import { DatesProvider, MonthPickerInput } from "@mantine/dates";
import type { ReactNode, Ref } from "react";
import { fromDateString, toDateString, type YearMonth } from "../model/yearMonth";

// 백엔드가 받는 연도와 같다
const minDate = "1900-01-01";
const maxDate = "2100-12-01";

interface MonthFieldProps {
  label: string;
  value: YearMonth | null;
  onChange: (value: YearMonth | null) => void;
  description?: string;
  placeholder?: string;
  error?: ReactNode;
  disabled?: boolean;
  withAsterisk?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export function MonthField({ value, onChange, placeholder = "달 고르기", ...props }: MonthFieldProps) {
  return (
    <DatesProvider settings={{ locale: "ko" }}>
      <MonthPickerInput
        size="md"
        valueFormat="YYYY년 M월"
        yearLabelFormat="YYYY년"
        monthsListFormat="M월"
        decadeLabelFormat="YYYY년"
        minDate={minDate}
        maxDate={maxDate}
        ariaLabels={{
          previousYear: "이전 해",
          nextYear: "다음 해",
          previousDecade: "이전 10년",
          nextDecade: "다음 10년",
          yearLevelControl: "연도 고르기",
        }}
        placeholder={placeholder}
        value={value ? toDateString(value) : null}
        onChange={(date) => onChange(date ? fromDateString(date) : null)}
        {...props}
      />
    </DatesProvider>
  );
}
