import { Textarea, TextInput } from "@mantine/core";
import type { UseFormRegisterReturn } from "react-hook-form";
import { wideField } from "@/shared/components/AdminForm";
import { type DetailRow, detailRowMaxLength } from "../model/detailRow";

// 세부 항목 한 줄의 입력. SortableFieldList 안에서 쓴다
export function DetailRowFields({ register }: { register: (field: keyof DetailRow) => UseFormRegisterReturn }) {
  return (
    <>
      <TextInput label="이름" required maxLength={detailRowMaxLength.label} {...register("label")} />
      <TextInput label="요약" required maxLength={detailRowMaxLength.summary} {...register("summary")} />
      <Textarea
        label="내용"
        required
        autosize
        minRows={2}
        className={wideField}
        maxLength={detailRowMaxLength.body}
        {...register("body")}
      />
    </>
  );
}
