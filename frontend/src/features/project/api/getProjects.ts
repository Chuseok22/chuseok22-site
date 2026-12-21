import type { Project } from "../model/types";
import { projectsSeed } from "./projects.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getProjects(): Promise<readonly Project[]> {
  return Promise.resolve(projectsSeed);
}
