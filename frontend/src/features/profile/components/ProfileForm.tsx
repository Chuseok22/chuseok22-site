"use client";

import { TextInput } from "@mantine/core";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { ImageField } from "@/shared/components/ImageField";
import { runAction } from "@/shared/lib/runAction";
import { saveProfile } from "../api/saveProfile";
import { toExternalLinks } from "../model/externalLinks";
import { profileMaxLengths, type ProfileFormValues, toProfileRequest } from "../model/profileForm";
import { Hero } from "./Hero";

export function ProfileForm({ initialValues }: { initialValues: ProfileFormValues }) {
  const { control, register, handleSubmit, reset, formState } = useForm<ProfileFormValues>({ defaultValues: initialValues });
  const field = (name: keyof typeof profileMaxLengths) => ({ ...register(name), maxLength: profileMaxLengths[name] });
  const values = useWatch({ control, compute: (current) => current });
  const draft = { ...toProfileRequest(values), avatarUrl: values.avatar?.url ?? null };

  const save = handleSubmit(async (values) => {
    // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
    if (await runAction(() => saveProfile(values))) reset(values, { keepValues: true });
  });

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<Hero profile={draft} links={toExternalLinks(draft)} />}
    >
      <AdminFormSection title="기본 정보">
        <TextInput label="이름" required {...field("name")} />
        <TextInput label="영문 이름" required {...field("englishName")} />
        <TextInput label="역할" required className={wideField} {...field("role")} />
        <Controller
          control={control}
          name="avatar"
          render={({ field: { value, onChange } }) => <ImageField label="프로필 사진" className={wideField} value={value} onChange={onChange} />}
        />
      </AdminFormSection>
      <AdminFormSection title="소개" description="이름 아래에 두 줄로 보입니다.">
        <TextInput label="첫 줄" required className={wideField} {...field("introLineFirst")} />
        <TextInput label="둘째 줄" required className={wideField} {...field("introLineSecond")} />
      </AdminFormSection>
      <AdminFormSection title="링크" description="비워 두면 공개 화면에 나오지 않습니다.">
        <TextInput label="이메일" type="email" className={wideField} {...field("email")} />
        <TextInput label="GitHub 주소" type="url" {...field("githubUrl")} />
        <TextInput label="LinkedIn 주소" type="url" {...field("linkedinUrl")} />
      </AdminFormSection>
    </AdminForm>
  );
}
