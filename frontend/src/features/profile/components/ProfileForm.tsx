"use client";

import { useForm } from "react-hook-form";
import { AdminForm } from "@/shared/components/AdminForm";
import { TextField } from "@/shared/components/TextField";
import { showResult } from "@/shared/lib/showResult";
import { saveProfile } from "../api/saveProfile";
import { profileMaxLengths, type ProfileFormValues } from "../model/profileForm";
import styles from "./ProfileForm.module.scss";

export function ProfileForm({ initialValues }: { initialValues: ProfileFormValues }) {
  const { register, handleSubmit, reset, formState } = useForm<ProfileFormValues>({ defaultValues: initialValues });
  const field = (name: keyof ProfileFormValues) => ({ ...register(name), maxLength: profileMaxLengths[name] });

  const save = handleSubmit(async (values) => {
    const result = await saveProfile(values);
    if (result.isSuccess) reset(values);
    showResult(result);
  });

  return (
    <AdminForm isDirty={formState.isDirty} isSaving={formState.isSubmitting} onSubmit={save}>
      <div className={styles.fields}>
        <TextField label="이름" required {...field("name")} />
        <TextField label="영문 이름" required {...field("englishName")} />
        <TextField label="역할" required {...field("role")} />
        <TextField label="소개 첫 줄" required isWide {...field("introLineFirst")} />
        <TextField label="소개 둘째 줄" required isWide {...field("introLineSecond")} />
        <TextField label="이메일" type="email" {...field("email")} />
        <TextField label="GitHub 주소" type="url" {...field("githubUrl")} />
        <TextField label="LinkedIn 주소" type="url" {...field("linkedinUrl")} />
      </div>
    </AdminForm>
  );
}
