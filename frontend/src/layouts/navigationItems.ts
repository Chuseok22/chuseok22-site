import { sectionIds } from "@/shared/lib/sectionIds";

export interface NavigationItem {
  id: string;
  label: string;
}

export const navigationItems: readonly NavigationItem[] = [
  { id: sectionIds.approach, label: "How I Work" },
  { id: sectionIds.work, label: "Team Projects" },
  { id: sectionIds.career, label: "Experience" },
  { id: sectionIds.background, label: "Education & Activities" },
  { id: sectionIds.awards, label: "Awards" },
  { id: sectionIds.writing, label: "Writing" },
  { id: sectionIds.timeline, label: "Timeline" },
];
