import type { Project, ProjectSlide } from "./types";

const SUMMARY_TECH_COUNT = 3;

export interface ProjectImage {
  url: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
}

// 그림이 아직 없는 캡처는 공개 화면에 보이지 않는다
export function toProjectImages(slides: readonly ProjectSlide[]): ProjectImage[] {
  return slides.flatMap(({ imageUrl, width, height, caption, alt }) =>
    imageUrl && width && height ? [{ url: imageUrl, width, height, caption, alt }] : [],
  );
}

// 목록에 보이는 대표 기술. 기술 묶음의 앞에서부터 고른다
export function toSummaryTech(techGroups: Project["techGroups"]): string {
  return techGroups
    .flatMap(({ items }) => items)
    .slice(0, SUMMARY_TECH_COUNT)
    .join(", ");
}

// 마지막 프로젝트 다음은 처음이다. 하나뿐이면 다음이 없다
export function findNextProject(projects: readonly Project[], currentId: string): Project | null {
  const index = projects.findIndex(({ id }) => id === currentId);
  const next = projects[(index + 1) % projects.length];
  return next && next.id !== currentId ? next : null;
}
