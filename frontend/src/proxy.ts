import { type NextRequest, NextResponse } from "next/server";
import { isMissingPost } from "@/features/post/api/getPost";
import { blogPath } from "@/features/post/model/postPath";
import { isMissingProject } from "@/features/project/api/getProjects";
import { projectsPath } from "@/features/project/model/projectPath";
import { adminLoginPath, isUnauthorized, refreshAdminTokens } from "@/shared/lib/adminSession";
import { accessCookieName, expiredAdminCookies, refreshCookieName, toAdminCookies } from "@/shared/lib/adminTokens";

export const config = { matcher: ["/admin", "/admin/:path*", "/blog/:slug", "/projects/:slug"] };

const publicDocuments = [
  { prefix: `${blogPath}/`, isMissing: isMissingPost },
  { prefix: `${projectsPath}/`, isMissing: isMissingProject },
];
// 어느 라우트와도 맞지 않는 주소. app/not-found.tsx를 404 상태로 보여 준다
const missingPagePath = "/not-found";

export function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;
  const publicDocument = publicDocuments.find(({ prefix }) => pathname.startsWith(prefix));
  if (!publicDocument) return guardAdmin(request);
  return guardDocument(request, () => publicDocument.isMissing(pathname.slice(publicDocument.prefix.length)));
}

// 화면은 껍데기부터 보내므로 그 안에서 글이 없다는 것을 알면 상태가 이미 200이다. 보내기 전에 확인한다
async function guardDocument(request: NextRequest, isMissing: () => Promise<boolean>): Promise<NextResponse> {
  try {
    if (await isMissing()) return NextResponse.rewrite(new URL(missingPagePath, request.url));
  } catch (error) {
    // 백엔드에 닿지 못하면 화면이 안내한다
    console.error(error);
  }
  return NextResponse.next();
}

// 쿠키가 있는지만 보고 미리 거른다. 권한은 화면과 백엔드가 다시 확인한다
async function guardAdmin(request: NextRequest): Promise<NextResponse> {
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
