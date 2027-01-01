"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { type ActionResult, toFailure } from "@/shared/lib/actionResult";
import { adminLoginPath, endAdminSession, startAdminSession } from "@/shared/lib/adminSession";
import { type AdminTokens, refreshCookieName } from "@/shared/lib/adminTokens";
import { requestBackend } from "@/shared/lib/backend";

export async function logIn(_previous: ActionResult | null, form: FormData): Promise<ActionResult> {
  try {
    const tokens = await requestBackend<AdminTokens>("/api/admin/login", {
      method: "POST",
      body: { username: String(form.get("username") ?? ""), password: String(form.get("password") ?? "") },
    });
    await startAdminSession(tokens);
  } catch (error) {
    return toFailure(error);
  }
  redirect("/admin");
}

export async function logOut(): Promise<void> {
  const refreshToken = (await cookies()).get(refreshCookieName)?.value;
  if (refreshToken) {
    try {
      await requestBackend("/api/auth/logout", { method: "POST", body: { refreshToken } });
    } catch (error) {
      // 백엔드가 꺼져 있어도 이 브라우저에서는 로그아웃한다
      console.error(error);
    }
  }
  await endAdminSession();
  redirect(adminLoginPath);
}
