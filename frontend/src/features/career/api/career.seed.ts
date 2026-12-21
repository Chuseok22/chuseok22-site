import type { CareerEntry } from "../model/types";

// 기존 사이트의 사실로 쓴 초안이다. 기관 로고는 준비되면 추가한다.
export const careerSeed: readonly CareerEntry[] = [
  {
    id: "targit",
    organization: "타킷",
    role: "개발자",
    employer: "타킷주식회사",
    period: "2026.01 — 현재",
    features: [
      {
        title: "웨이티 플러스\n앱 개발",
        body: [
          "대학 학식 주문 앱을 전면 리뉴얼한 iOS·Android 크로스플랫폼 앱의 개발을 전담합니다. 주문·결제부터 푸시, 광고·오퍼월 기반 BM, 네이티브 SDK 연동, CI/CD, 스토어 배포까지 한 사람이 이어서 맡았습니다.",
        ],
        statsTitle: "운영 규모",
        stats: [
          { value: "~4,000", label: "DAU" },
          { value: "3", label: "운영 대학 이상" },
          { value: "2", label: "스토어" },
        ],
        rows: [],
      },
    ],
  },
  {
    id: "tutoring",
    organization: "과외",
    role: "개인 과외 (Freelance)",
    employer: "물리학 개인 과외",
    period: "2020.03 — 현재",
    features: [
      {
        title: "수학·물리·지구과학\n개인 과외",
        body: [
          "2020년부터 중·고등학생을 대상으로 수학, 물리, 지구과학 개인 과외를 진행하고 있습니다. 주요 지도 성과로 서울대학교 지구환경과학부 합격 사례가 있습니다.",
        ],
        rows: [
          { label: "지도 과목", summary: "수학 · 물리 · 지구과학", body: "중·고등학생 대상 개인 과외입니다." },
          { label: "지도 성과", summary: "서울대 지구환경과학부 합격", body: "지도한 학생이 서울대학교 지구환경과학부에 합격했습니다." },
        ],
      },
    ],
  },
];
