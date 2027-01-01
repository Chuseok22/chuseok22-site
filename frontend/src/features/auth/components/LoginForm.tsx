"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/components/Button";
import { TextField } from "@/shared/components/TextField";
import { showResult } from "@/shared/lib/showResult";
import { logIn } from "../api/actions";
import styles from "./LoginForm.module.scss";

export function LoginForm() {
  const [result, submit, isPending] = useActionState(logIn, null);

  useEffect(() => {
    if (!result) return;
    showResult(result);
    // 로그인에 성공해 화면을 떠나면 이전 실패 안내를 치운다
    return () => void toast.dismiss();
  }, [result]);

  return (
    <form action={submit} className={styles.form}>
      <h1 className={styles.title}>관리자</h1>
      <TextField label="아이디" name="username" autoComplete="username" autoCapitalize="none" required />
      <TextField label="비밀번호" name="password" type="password" autoComplete="current-password" required />
      <Button type="submit" disabled={isPending}>
        {isPending ? "로그인 중" : "로그인"}
      </Button>
    </form>
  );
}
