export interface AdminTokens {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

interface CookieOptions {
  httpOnly: true;
  secure: true;
  sameSite: "lax";
  path: string;
  maxAge: number;
}

export interface AdminCookie extends CookieOptions {
  name: string;
  value: string;
}

export const accessCookieName = "admin_at";
export const refreshCookieName = "admin_rt";

// 쿠키가 토큰보다 먼저 사라져야 만료된 토큰을 보내지 않고 갱신한다
const ACCESS_COOKIE_MARGIN_SECONDS = 300;

const baseOptions = { httpOnly: true, secure: true, sameSite: "lax", path: "/admin" } as const;

function secondsUntil(instant: string, now: number): number {
  return Math.max(0, Math.floor((Date.parse(instant) - now) / 1000));
}

export function toAdminCookies(tokens: AdminTokens, now: number): AdminCookie[] {
  const accessSeconds = secondsUntil(tokens.accessTokenExpiresAt, now) - ACCESS_COOKIE_MARGIN_SECONDS;
  return [
    { ...baseOptions, name: accessCookieName, value: tokens.accessToken, maxAge: Math.max(0, accessSeconds) },
    {
      ...baseOptions,
      name: refreshCookieName,
      value: tokens.refreshToken,
      maxAge: secondsUntil(tokens.refreshTokenExpiresAt, now),
    },
  ];
}

// 심을 때와 같은 path로 지워야 브라우저가 지운다
export function expiredAdminCookies(): AdminCookie[] {
  return [accessCookieName, refreshCookieName].map((name) => ({ ...baseOptions, name, value: "", maxAge: 0 }));
}
