import { type NextRequest, NextResponse } from "next/server";
import { adminLoginPath, isUnauthorized, refreshAdminTokens } from "@/shared/lib/adminSession";
import { accessCookieName, expiredAdminCookies, refreshCookieName, toAdminCookies } from "@/shared/lib/adminTokens";

export const config = { matcher: ["/admin", "/admin/:path*"] };

// 쿠키가 있는지만 보고 미리 거른다. 권한은 화면과 백엔드가 다시 확인한다
export async function proxy(request: NextRequest) {
  // Server Action을 리다이렉트하면 호출한 화면이 실패를 알 수 없다. 액션은 스스로 갱신하고 결과를 돌려준다
  if (request.headers.has("next-action")) return NextResponse.next();

  if (request.nextUrl.pathname === adminLoginPath || request.cookies.has(accessCookieName)) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get(refreshCookieName)?.value;
  if (!refreshToken) return NextResponse.redirect(new URL(adminLoginPath, request.url));

  try {
    const renewed = toAdminCookies(await refreshAdminTokens(refreshToken), Date.now());
    // 이번 요청의 화면도 새 토큰을 보게 한다. 옛 RT를 다시 쓰면 재사용으로 걸린다
    for (const { name, value } of renewed) request.cookies.set(name, value);
    const response = NextResponse.next({ request: { headers: request.headers } });
    for (const cookie of renewed) response.cookies.set(cookie);
    return response;
  } catch (error) {
    // 백엔드에 닿지 못했을 때 쿠키를 지우면 잠깐의 장애로 로그아웃된다
    if (!isUnauthorized(error)) {
      console.error(error);
      return NextResponse.next();
    }
    const response = NextResponse.redirect(new URL(adminLoginPath, request.url));
    for (const cookie of expiredAdminCookies()) response.cookies.set(cookie);
    return response;
  }
}
