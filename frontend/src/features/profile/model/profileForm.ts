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
}

// 백엔드 검증과 같은 길이다
export const profileMaxLengths: Record<keyof ProfileFormValues, number> = {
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
  };
}

export function toProfileRequest({ introLineFirst, introLineSecond, ...fields }: ProfileFormValues) {
  return { ...fields, introLines: [introLineFirst, introLineSecond] };
}

// 관리자 홈의 "채울 것"에 나오는 문구다
export function findMissingProfileParts(profile: Profile | null): string[] {
  if (!profile) return ["프로필을 아직 쓰지 않았습니다"];
  return [
    profile.email ? null : "이메일이 비어 있습니다",
    profile.githubUrl ? null : "GitHub 주소가 비어 있습니다",
    profile.linkedinUrl ? null : "LinkedIn 주소가 비어 있습니다",
  ].filter((message) => message !== null);
}
