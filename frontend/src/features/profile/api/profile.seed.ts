import type { Profile } from "../model/types";

// 이름, 역할, 영문 이름, 소개 두 줄은 초안이다. 최종 문구는 사용자가 정한다.
// 이메일은 시드에 넣지 않는다.
export const profileSeed: Profile = {
  name: "백지훈",
  englishName: "Baek Jihoon",
  role: "Software Engineer",
  introLines: ["설계하고, 배포하고, 운영합니다.", "사용자 피드백으로 계속 고칩니다."],
  avatarUrl: null,
  githubUrl: "https://github.com/Chuseok22",
  linkedinUrl: "https://linkedin.com/in/chuseok22",
};
