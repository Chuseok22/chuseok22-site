import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { type AdminTokens, accessCookieName, expiredAdminCookies, refreshCookieName, toAdminCookies } from "./adminTokens";
import { BackendError, requestBackend } from "./backend";

export const adminLoginPath = "/admin/login";

// 갱신과 로그아웃은 AT 없이 부른다. 만료된 AT가 붙으면 갱신까지 거절될 수 있다
export function refreshAdminTokens(refreshToken: string): Promise<AdminTokens> {
  return requestBackend("/api/auth/refresh", { method: "POST", body: { refreshToken } });
}

export function isUnauthorized(error: unknown): boolean {
  return error instanceof BackendError && error.status === 401;
}

// 아래 두 함수는 쿠키를 쓰므로 Server Action에서만 부른다
export async function startAdminSession(tokens: AdminTokens): Promise<void> {
  const store = await cookies();
  for (const cookie of toAdminCookies(tokens, Date.now())) store.set(cookie);
}

export async function endAdminSession(): Promise<void> {
  const store = await cookies();
  for (const cookie of expiredAdminCookies()) store.set(cookie);
}

// 화면을 그리기 전에 로그인을 확인한다
export async function requireAdmin(): Promise<void> {
  await readAsAdmin("/api/admin/session");
}

// 화면을 그리면서 관리자 API를 읽는다. 렌더 중에는 쿠키를 쓸 수 없어 갱신하지 않는다
export async function readAsAdmin<Result>(path: string): Promise<Result> {
  const store = await cookies();
  const accessToken = store.get(accessCookieName)?.value;
  if (!accessToken) {
    // RT만 있으면 proxy가 백엔드에 닿지 못해 갱신하지 못한 것이다. 로그인은 아직 살아 있다
    if (store.has(refreshCookieName)) throw new Error("로그인을 갱신하지 못했습니다");
    redirect(adminLoginPath);
  }
  try {
    return await requestBackend<Result>(path, { accessToken });
  } catch (error) {
    if (isUnauthorized(error)) redirect(adminLoginPath);
    throw error;
  }
}

// 백엔드에 아무것도 쓰지 않는 Server Action이 로그인을 확인한다
export async function verifyAdminAction(): Promise<void> {
  await requestAsAdmin("/api/admin/session", { method: "GET" });
}

// Server Action에서 관리자 API를 부른다. 401이면 한 번만 갱신하고 다시 시도한다
export async function requestAsAdmin<Result>(path: string, request: { method: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown }): Promise<Result> {
  const store = await cookies();
  const accessToken = store.get(accessCookieName)?.value;
  if (accessToken) {
    try {
      return await requestBackend<Result>(path, { ...request, accessToken });
    } catch (error) {
      if (!isUnauthorized(error)) throw error;
    }
  }

  const refreshToken = store.get(refreshCookieName)?.value;
  const tokens = refreshToken ? await refreshOrNull(refreshToken) : null;
  // 여기서 쿠키를 지우거나 이동하면 쓰던 입력이 사라진다. 안내만 하고 쿠키는 다음 화면 이동 때 proxy가 정리한다
  if (!tokens) throw new BackendError(401, "로그인이 끝났습니다. 새 탭에서 다시 로그인한 뒤 저장해 주세요");
  await startAdminSession(tokens);
  return requestBackend<Result>(path, { ...request, accessToken: tokens.accessToken });
}

async function refreshOrNull(refreshToken: string): Promise<AdminTokens | null> {
  try {
    return await refreshAdminTokens(refreshToken);
  } catch (error) {
    if (isUnauthorized(error)) return null;
    throw error;
  }
}
