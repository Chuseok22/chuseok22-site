import type { Profile } from "../model/types";
import { profileSeed } from "./profile.seed";

// 백엔드 API가 생기면 이 함수 안만 바꾼다
export function getProfile(): Promise<Profile> {
  return Promise.resolve(profileSeed);
}
