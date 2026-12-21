import type { CareerEntry } from "../model/types";
import { careerSeed } from "./career.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getCareer(): Promise<readonly CareerEntry[]> {
  return Promise.resolve(careerSeed);
}
