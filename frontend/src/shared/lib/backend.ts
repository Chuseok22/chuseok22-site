import "server-only";

const REQUEST_TIMEOUT_MS = 10_000;

// message는 백엔드가 사용자에게 보여 주려고 만든 문구다
export class BackendError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "BackendError";
  }
}

interface BackendRequest {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  accessToken?: string;
}

export async function requestBackend<Result>(path: string, request: BackendRequest = {}): Promise<Result> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL 환경 변수가 없습니다");

  const headers = new Headers();
  if (request.body !== undefined) headers.set("Content-Type", "application/json");
  if (request.accessToken) headers.set("Authorization", `Bearer ${request.accessToken}`);

  const response = await fetch(new URL(path, baseUrl), {
    method: request.method ?? "GET",
    headers,
    body: request.body === undefined ? undefined : JSON.stringify(request.body),
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as { errorMessage?: string } | null;
    throw new BackendError(response.status, error?.errorMessage ?? `백엔드 응답 ${response.status}`);
  }
  return (response.status === 204 ? undefined : await response.json()) as Result;
}
