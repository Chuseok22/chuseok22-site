import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { StoredImage } from "@/shared/lib/storedImage";
import type { Profile } from "./types";

export interface ProfileFormValues {
  name: string;
  englishName: string;
  role: string;
  introLineFirst: string;
  introLineSecond: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  avatar: StoredImage | null;
}

// 백엔드 검증과 같은 길이다
export const profileMaxLengths: Record<keyof Omit<ProfileFormValues, "avatar">, number> = {
  name: 50,
  englishName: 100,
  role: 100,
  introLineFirst: 200,
  introLineSecond: 200,
  email: 255,
  githubUrl: 500,
  linkedinUrl: 500,
};

export function toProfileFormValues(profile: Profile | null): ProfileFormValues {
  return {
    name: profile?.name ?? "",
    englishName: profile?.englishName ?? "",
    role: profile?.role ?? "",
    introLineFirst: profile?.introLines[0] ?? "",
    introLineSecond: profile?.introLines[1] ?? "",
    email: profile?.email ?? "",
    githubUrl: profile?.githubUrl ?? "",
    linkedinUrl: profile?.linkedinUrl ?? "",
    avatar: profile?.avatarFileId && profile.avatarUrl ? { storedFileId: profile.avatarFileId, url: profile.avatarUrl } : null,
  };
}

// avatarFileId가 비면 백엔드가 사진을 해제하므로 항상 함께 보낸다
export function toProfileRequest({ introLineFirst, introLineSecond, avatar, ...fields }: ProfileFormValues) {
  return { ...fields, introLines: [introLineFirst, introLineSecond] as const, avatarFileId: avatar?.storedFileId ?? null };
}

export function getProfileStatus(profile: Profile | null): ContentStatus {
  const values = toProfileFormValues(profile);
  const total = Object.keys(values).length;
  if (!profile) return { filled: 0, total, missing: ["프로필을 아직 쓰지 않았습니다"] };
  return {
    filled: Object.values(values).filter(Boolean).length,
    total,
    missing: [
      profile.avatarFileId ? null : "프로필 사진이 없습니다",
      profile.email ? null : "이메일이 비어 있습니다",
      profile.githubUrl ? null : "GitHub 주소가 비어 있습니다",
      profile.linkedinUrl ? null : "LinkedIn 주소가 비어 있습니다",
    ].filter((message) => message !== null),
  };
}
