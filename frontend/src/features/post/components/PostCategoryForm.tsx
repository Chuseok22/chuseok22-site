"use client";

import { TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { AdminForm, AdminFormSection } from "@/shared/components/AdminForm";
import { runAction } from "@/shared/lib/runAction";
import { createPostCategory, updatePostCategory } from "../api/actions";
import { type PostCategoryFormValues, postCategoryAdminPath, postMaxLength, slugHint, slugPattern } from "../model/postForm";

export function PostCategoryForm({ id, initialValues }: { id?: string; initialValues: PostCategoryFormValues }) {
  const router = useRouter();
  const { register, handleSubmit, reset, formState } = useForm<PostCategoryFormValues>({ defaultValues: initialValues });

  const save = handleSubmit(async (values) => {
    if (!(await runAction(() => (id ? updatePostCategory(id, values) : createPostCategory(values))))) return;
    if (id) {
      // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
      reset(values, { keepValues: true });
      return;
    }
    // 떠난 화면도 입력을 기억하므로 비우지 않으면 다음 추가 화면에 방금 쓴 글이 남는다
    reset();
    router.replace(postCategoryAdminPath);
  });

  return (
    <AdminForm isDirty={formState.isDirty} isSaving={formState.isSubmitting} onSubmit={save} onReset={() => reset()}>
      <AdminFormSection title="분류" description="주소를 바꾸면 이 분류로 거른 목록의 이전 주소는 빈 목록이 됩니다.">
        <TextInput label="이름" required maxLength={postMaxLength.categoryName} {...register("name")} />
        <TextInput
          label="주소"
          description={slugHint}
          required
          placeholder="infra"
          pattern={slugPattern}
          title={slugHint}
          maxLength={postMaxLength.slug}
          {...register("slug")}
        />
      </AdminFormSection>
    </AdminForm>
  );
}
