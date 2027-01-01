import { sectionIds } from "@/shared/lib/sectionIds";

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

// 홈의 섹션. 다른 화면에서도 홈의 그 자리로 간다
export const navigationItems: readonly NavigationItem[] = [
  { id: sectionIds.approach, label: "How I Work", href: `/#${sectionIds.approach}` },
  { id: sectionIds.work, label: "Team Projects", href: `/#${sectionIds.work}` },
  { id: sectionIds.career, label: "Experience", href: `/#${sectionIds.career}` },
  { id: sectionIds.background, label: "Education & Activities", href: `/#${sectionIds.background}` },
  { id: sectionIds.awards, label: "Awards", href: `/#${sectionIds.awards}` },
  { id: sectionIds.writing, label: "Writing", href: `/#${sectionIds.writing}` },
  { id: sectionIds.timeline, label: "Timeline", href: `/#${sectionIds.timeline}` },
];

export const blogNavigationId = "blog";

// 헤더 메뉴. 섹션 다음에 다른 화면으로 가는 링크가 온다
export const headerItems: readonly NavigationItem[] = [...navigationItems, { id: blogNavigationId, label: "Blog", href: "/blog" }];
