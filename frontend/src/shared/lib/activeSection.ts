// 앵커 이동 직후 섹션 상단이 기준선보다 소수 픽셀 아래에 놓여도 그 섹션으로 본다
const SUBPIXEL_TOLERANCE = 0.5;

export interface SectionOffset {
  id: string;
  top: number;
}

// sections는 top 오름차순이어야 한다. 고정 헤더에 가려지는 높이만큼 기준선을 내려서 본다.
// 마지막 섹션이 짧으면 맨 아래까지 내려도 기준선에 닿지 못하므로, 맨 아래에서는 마지막 섹션을 활성으로 본다
export function getActiveSectionId(
  sections: readonly SectionOffset[],
  scrollY: number,
  headerOffset: number,
  isAtPageBottom = false,
): string | null {
  if (isAtPageBottom) return sections.at(-1)?.id ?? null;
  const baseline = scrollY + headerOffset;
  let activeId: string | null = null;
  for (const section of sections) {
    if (section.top > baseline + SUBPIXEL_TOLERANCE) break;
    activeId = section.id;
  }
  return activeId;
}
