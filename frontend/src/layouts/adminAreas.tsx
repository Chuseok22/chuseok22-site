import { IconCompass, IconTrophy, IconUser } from "@tabler/icons-react";
import type { ReactNode } from "react";

export interface AdminArea {
  href: string;
  label: string;
  icon: ReactNode;
}

export const adminHomePath = "/admin";

// 메뉴와 홈 카드가 함께 쓴다. 데이터가 연결된 도메인만 넣는다
export const adminAreas = {
  profile: { href: "/admin/profile", label: "프로필", icon: <IconUser /> },
  approach: { href: "/admin/approach", label: "일하는 방식", icon: <IconCompass /> },
  awards: { href: "/admin/awards", label: "수상", icon: <IconTrophy /> },
} satisfies Record<string, AdminArea>;
