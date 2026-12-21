import type { PostCard } from "../model/types";
import { postSeed } from "./post.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getPosts(): Promise<readonly PostCard[]> {
  return Promise.resolve(postSeed);
}
