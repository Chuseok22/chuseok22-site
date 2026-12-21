import type { TimelineItem } from "./types";
import { monthOffset } from "./yearMonth";

// 시작이 늦은 항목이 앞에 온다. 시작이 같으면 입력 순서를 지킨다
export function sortByStartDescending(items: readonly TimelineItem[]): TimelineItem[] {
  return [...items].sort((a, b) => monthOffset(b.start, a.start));
}
