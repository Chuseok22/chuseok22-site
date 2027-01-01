"use client";

import { Button, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useActionState } from "react";
import { runAction } from "@/shared/lib/runAction";
import { logIn } from "../api/actions";

// 실패하면 React가 입력을 비우므로 아이디는 상태로 되돌려 다시 쓰지 않게 한다
async function submitLogin(_username: string, form: FormData): Promise<string> {
  await runAction(() => logIn(form));
  return String(form.get("username") ?? "");
}

export function LoginForm() {
  const [username, submit, isPending] = useActionState(submitLogin, "");

  return (
    <form action={submit}>
      <Stack gap="lg">
        <div>
          <Title order={1}>관리자 로그인</Title>
          <Text c="dimmed">사이트 내용을 고치려면 로그인하세요.</Text>
        </div>
        <TextInput
          label="아이디"
          name="username"
          defaultValue={username}
          autoComplete="username"
          autoCapitalize="none"
          withAsterisk={false}
          required
        />
        <PasswordInput
          label="비밀번호"
          name="password"
          autoComplete="current-password"
          withAsterisk={false}
          visibilityToggleButtonProps={{ "aria-label": "비밀번호 보기" }}
          required
        />
        <Button type="submit" loading={isPending} fullWidth>
          로그인
        </Button>
      </Stack>
    </form>
  );
}
