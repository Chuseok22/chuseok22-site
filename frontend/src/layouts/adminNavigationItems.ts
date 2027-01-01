export interface AdminNavigationItem {
  href: string;
  label: string;
}

export const adminHomePath = "/admin";

// 데이터가 연결된 도메인만 넣는다
export const adminNavigationItems: readonly AdminNavigationItem[] = [{ href: "/admin/profile", label: "프로필" }];
