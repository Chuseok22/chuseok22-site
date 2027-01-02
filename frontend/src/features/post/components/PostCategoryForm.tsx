"use client";

import { TextInput } from "@mantine/core";
import { useForm } from "react-hook-form";
import { AdminForm, AdminFormSection } from "@/shared/components/AdminForm";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import { slugHint, slugMaxLength, slugPattern } from "@/shared/lib/slug";
import { createPostCategory, updatePostCategory } from "../api/actions";
import { type PostCategoryFormValues, postCategoryAdminPath, postMaxLength } from "../model/postForm";

export function PostCategoryForm({ id, initialValues }: { id?: string; initialValues: PostCategoryFormValues }) {
  const { register, handleSubmit, reset, formState } = useForm<PostCategoryFormValues>({ defaultValues: initialValues });

  const save = handleSubmit(
    useSaveEntry({ id, listPath: postCategoryAdminPath, reset, onCreate: createPostCategory, onUpdate: updatePostCategory }),
  );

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
          maxLength={slugMaxLength}
          {...register("slug")}
        />
      </AdminFormSection>
    </AdminForm>
  );
}
