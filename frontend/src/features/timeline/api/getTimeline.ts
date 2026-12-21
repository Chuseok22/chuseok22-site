import type { TimelineItem } from "../model/types";
import type { YearMonth } from "../model/yearMonth";
import { timelineAsOf, timelineSeed } from "./timeline.seed";

export interface Timeline {
  asOf: YearMonth;
  items: readonly TimelineItem[];
}

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getTimeline(): Promise<Timeline> {
  return Promise.resolve({ asOf: timelineAsOf, items: timelineSeed });
}
