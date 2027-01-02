import { sectionIds } from "@/shared/lib/sectionIds";

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

// 홈의 섹션이자 헤더 메뉴. 다른 화면에서도 홈의 그 자리로 간다
export const navigationItems: readonly NavigationItem[] = [
  { id: sectionIds.projects, label: "Projects", href: `/#${sectionIds.projects}` },
  { id: sectionIds.career, label: "Experience", href: `/#${sectionIds.career}` },
  { id: sectionIds.approach, label: "How I Work", href: `/#${sectionIds.approach}` },
  { id: sectionIds.background, label: "Education & Activities", href: `/#${sectionIds.background}` },
  { id: sectionIds.awards, label: "Awards", href: `/#${sectionIds.awards}` },
  { id: sectionIds.blog, label: "Blog", href: `/#${sectionIds.blog}` },
  { id: sectionIds.timeline, label: "Timeline", href: `/#${sectionIds.timeline}` },
];
