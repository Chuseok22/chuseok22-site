import { Textarea, TextInput } from "@mantine/core";
import type { UseFormRegisterReturn } from "react-hook-form";
import { type AccordionRow, accordionRowMaxLength } from "../lib/accordionRow";
import { wideField } from "./AdminForm";

// 펼침 항목 한 줄의 입력. SortableFieldList 안에서 쓴다
export function AccordionRowFields({ register }: { register: (field: keyof AccordionRow) => UseFormRegisterReturn }) {
  return (
    <>
      <TextInput label="이름" required maxLength={accordionRowMaxLength.label} {...register("label")} />
      <TextInput label="요약" required maxLength={accordionRowMaxLength.summary} {...register("summary")} />
      <Textarea
        label="펼치면 보이는 내용"
        required
        autosize
        minRows={2}
        className={wideField}
        maxLength={accordionRowMaxLength.body}
        {...register("body")}
      />
    </>
  );
}
