// 앵커 이동 직후 섹션 상단이 기준선보다 소수 픽셀 아래에 놓여도 그 섹션으로 본다
const SUBPIXEL_TOLERANCE = 0.5;
// 문서 끝에서 화면 높이의 이 비율만큼 남았을 때부터 기준선을 내린다.
// 좁히면 마지막 섹션이 펼쳐져 문서가 길어질 때 앞 섹션으로 돌아가고,
// 넓히면 메뉴로 끝에서 두 번째 섹션에 갔을 때 마지막 섹션이 선택된다
const END_ZONE_RATIO = 0.4;

export interface SectionOffset {
  id: string;
  top: number;
}

export interface ScrollPosition {
  scrollY: number;
  maxScroll: number;
  viewportHeight: number;
  // 화면 위에서 기준선까지의 거리
  lineOffset: number;
}

// 마지막 섹션들은 문서가 끝나서 기준선까지 올라오지 못한다. 끝에 가까워질수록 기준선을 화면 아래까지 내려
// 차례로 지나가게 한다. 스크롤과 기준선이 같은 방향으로만 움직여 선택이 되돌아가지 않는다
function getBaseline({ scrollY, maxScroll, viewportHeight, lineOffset }: ScrollPosition): number {
  const endZone = Math.min(viewportHeight * END_ZONE_RATIO, maxScroll);
  const remaining = Math.max(maxScroll - scrollY, 0);
  const progress = endZone > 0 ? Math.max(1 - remaining / endZone, 0) : 1;
  return scrollY + lineOffset + (viewportHeight - lineOffset) * progress;
}

// sections는 top 오름차순이어야 한다. 기준선을 지난 마지막 섹션을 고른다
export function getActiveSectionId(sections: readonly SectionOffset[], position: ScrollPosition): string | null {
  const baseline = getBaseline(position);
  let activeId: string | null = null;
  for (const section of sections) {
    if (section.top > baseline + SUBPIXEL_TOLERANCE) break;
    activeId = section.id;
  }
  return activeId;
}
