import type { Background } from "../model/types";
import { backgroundSeed } from "./background.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getBackground(): Promise<Background> {
  return Promise.resolve(backgroundSeed);
}
