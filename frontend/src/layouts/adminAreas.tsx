import {
  IconBriefcase,
  IconCompass,
  IconLayoutGrid,
  IconNews,
  IconPhotoX,
  IconSchool,
  IconTimeline,
  IconTrophy,
  IconUser,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

export interface AdminArea {
  href: string;
  label: string;
  icon: ReactNode;
}

export const adminHomePath = "/admin";

// 메뉴와 홈 카드가 함께 쓴다. 데이터가 연결된 도메인만 넣는다. files는 채울 것이 없어 홈 카드에는 나오지 않는다
export const adminAreas = {
  profile: { href: "/admin/profile", label: "프로필", icon: <IconUser /> },
  approach: { href: "/admin/approach", label: "일하는 방식", icon: <IconCompass /> },
  projects: { href: "/admin/projects", label: "프로젝트", icon: <IconLayoutGrid /> },
  career: { href: "/admin/career", label: "경력", icon: <IconBriefcase /> },
  background: { href: "/admin/background", label: "학력과 활동", icon: <IconSchool /> },
  awards: { href: "/admin/awards", label: "수상", icon: <IconTrophy /> },
  posts: { href: "/admin/posts", label: "글", icon: <IconNews /> },
  timeline: { href: "/admin/timeline", label: "타임라인", icon: <IconTimeline /> },
  files: { href: "/admin/files", label: "쓰지 않는 파일", icon: <IconPhotoX /> },
} satisfies Record<string, AdminArea>;
