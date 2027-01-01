"use client";

import { useRouter } from "next/navigation";
import type { FieldValues, UseFormReset } from "react-hook-form";
import type { ActionResult } from "../lib/actionResult";
import { runAction } from "../lib/runAction";

interface SaveEntryOptions<Values extends FieldValues> {
  // 없으면 새 항목이다
  id?: string;
  // 추가한 뒤 돌아갈 목록 화면
  listPath: string;
  reset: UseFormReset<Values>;
  onCreate: (values: Values) => Promise<ActionResult>;
  onUpdate: (id: string, values: Values) => Promise<ActionResult>;
}

// 목록이 있는 도메인의 편집 폼이 함께 쓰는 저장 흐름. 수정은 화면에 남고, 추가는 폼을 비우고 목록으로 간다
export function useSaveEntry<Values extends FieldValues>({ id, listPath, reset, onCreate, onUpdate }: SaveEntryOptions<Values>) {
  const router = useRouter();

  return async (values: Values): Promise<void> => {
    if (!(await runAction(() => (id ? onUpdate(id, values) : onCreate(values))))) return;
    if (id) {
      // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
      reset(values, { keepValues: true });
      return;
    }
    // 떠난 화면도 입력을 기억하므로 비우지 않으면 다음 추가 화면에 방금 쓴 글이 남는다
    reset();
    router.replace(listPath);
  };
}
