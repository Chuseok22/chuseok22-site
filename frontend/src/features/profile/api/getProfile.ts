import "server-only";
import { connection } from "next/server";
import { BackendError, requestBackend } from "@/shared/lib/backend";
import { toMediaPath } from "@/shared/lib/mediaPath";
import type { Profile } from "../model/types";

// 아직 저장한 프로필이 없으면 null이다
export async function getProfile(): Promise<Profile | null> {
  // 빌드할 때 백엔드를 부르지 않고 요청마다 가져온다
  await connection();
  try {
    const profile = await requestBackend<Profile>("/api/profile");
    return { ...profile, avatarUrl: profile.avatarUrl && toMediaPath(profile.avatarUrl) };
  } catch (error) {
    if (error instanceof BackendError && error.status === 404) return null;
    throw error;
  }
}
