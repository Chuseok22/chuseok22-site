import type { ApproachItem } from "../model/types";
import { approachSeed } from "./approach.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getApproach(): Promise<readonly ApproachItem[]> {
  return Promise.resolve(approachSeed);
}
