import type { AwardYear } from "../model/types";
import { awardSeed } from "./award.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getAwards(): Promise<readonly AwardYear[]> {
  return Promise.resolve(awardSeed);
}
