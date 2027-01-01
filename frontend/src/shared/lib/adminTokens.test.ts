import { describe, expect, it } from "vitest";
import { expiredAdminCookies, toAdminCookies } from "./adminTokens";

const now = Date.parse("2027-01-01T00:00:00Z");
const tokens = {
  accessToken: "access",
  accessTokenExpiresAt: "2027-01-01T01:00:00Z",
  refreshToken: "refresh",
  refreshTokenExpiresAt: "2027-01-31T00:00:00Z",
};

describe("toAdminCookies", () => {
  it("AT 쿠키는 토큰보다 5분 먼저, RT 쿠키는 토큰과 함께 만료된다", () => {
    const [access, refresh] = toAdminCookies(tokens, now);
    expect(access).toMatchObject({ value: "access", maxAge: 55 * 60 });
    expect(refresh).toMatchObject({ value: "refresh", maxAge: 30 * 24 * 60 * 60 });
  });

  it("이미 만료된 토큰의 수명은 음수가 되지 않는다", () => {
    const later = Date.parse("2027-03-01T00:00:00Z");
    expect(toAdminCookies(tokens, later).map((cookie) => cookie.maxAge)).toEqual([0, 0]);
  });

  it("스크립트가 읽을 수 없고 관리자 경로에만 보낸다", () => {
    for (const cookie of [...toAdminCookies(tokens, now), ...expiredAdminCookies()]) {
      expect(cookie).toMatchObject({ httpOnly: true, secure: true, sameSite: "lax", path: "/admin" });
    }
  });
});
