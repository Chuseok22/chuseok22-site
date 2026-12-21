import type { Project, ProjectSlide } from "../model/types";

// 앱 캡처가 준비되면 imageUrl만 채운다
function placeholderSlides(projectId: string): readonly ProjectSlide[] {
  return [1, 2, 3, 4].map((number) => ({
    id: `${projectId}-slide-${number}`,
    caption: "앱 화면 캡처 (준비 중)",
    alt: `앱 화면 캡처 ${number} 자리표시자`,
    imageUrl: null,
  }));
}

// 기존 사이트의 사실로 쓴 초안이다. 스토어·저장소 링크는 주소를 확인한 뒤에 채운다.
export const projectsSeed: readonly Project[] = [
  {
    id: "waitee-plus",
    kicker: "대학 학식 주문 앱 · 팀 프로젝트",
    title: "웨이티 플러스\n(Waitee+)",
    paragraphs: [
      [
        "대학 학식 주문 앱 ‘웨이티’를 전면 리뉴얼하는 프로젝트입니다. 서비스 운영사에 ",
        { text: "직접 콜드메일을 보내", emphasis: "bold" },
        " 협업을 성사시켰습니다.",
      ],
      [
        "PM·디자이너·개발자 3인 팀의 유일한 개발자로 참여해 앱 아키텍처 설계부터 주문·결제, 소셜 로그인, 푸시 알림, 광고·오퍼월 기반 BM, 네이티브 SDK 연동, CI/CD와 스토어 배포까지 개발 전반을 맡았습니다.",
      ],
      [
        "세종대학교, 성결대학교, 한성대학교 등 수도권 대학에서 운영되며, 웨이티 플러스 전환 이후 ",
        { text: "DAU 약 4,000명", emphasis: "bold" },
        " 규모의 실서비스를 지원합니다.",
      ],
    ],
    facts: [
      { label: "개발", value: "2026.01 — 진행 중" },
      { label: "참여", value: "3인 팀 · 유일한 개발자" },
      { label: "역할", value: "앱 개발 전담 · 아키텍처 · 네이티브 연동 · 배포" },
    ],
    links: [],
    techGroups: [
      { label: "앱", items: ["React", "TypeScript", "Capacitor", "TanStack Query", "Native Bridge"] },
      { label: "배포·운영", items: ["iOS", "Android", "AdMob", "GitHub Actions", "Fastlane"] },
    ],
    slides: placeholderSlides("waitee-plus"),
    panel: {
      kind: "scope",
      title: "담당 범위",
      rows: [
        { label: "설계", value: "앱 아키텍처" },
        { label: "기능", value: "주문·결제, 소셜 로그인, 푸시 알림" },
        { label: "수익", value: "광고·오퍼월 기반 BM" },
        { label: "배포", value: "네이티브 SDK 연동, CI/CD, 스토어 출시" },
      ],
    },
    detailGroups: [
      {
        title: "담당 영역",
        rows: [
          { label: "주문·결제", summary: "학식 주문 앱의 핵심 흐름", body: "대학 학식 주문 앱의 핵심 흐름인 주문과 결제를 개발했습니다." },
          { label: "소셜 로그인", summary: "계정 진입 흐름", body: "앱의 소셜 로그인 연동을 개발했습니다." },
          { label: "푸시 알림", summary: "사용자 알림 채널", body: "푸시 알림 연동을 개발했습니다." },
          { label: "광고·오퍼월", summary: "BM 연동", body: "광고·오퍼월 기반 수익 모델(BM)을 앱에 연동했습니다." },
        ],
      },
      {
        title: "플랫폼과 배포",
        rows: [
          { label: "네이티브 연동", summary: "Capacitor 브리지", body: "Capacitor 기반 앱에 네이티브 SDK를 연동했습니다." },
          { label: "CI/CD 배포", summary: "GitHub Actions · Fastlane", body: "GitHub Actions와 Fastlane으로 빌드와 스토어 배포를 자동화했습니다." },
        ],
      },
    ],
  },
  {
    id: "romrom",
    kicker: "물물교환 플랫폼 · 팀 프로젝트",
    title: "롬롬\n(RomRom)",
    paragraphs: [
      ["AI 추천과 위치 기반 탐색을 통해 물건·재능·서비스의 교환을 연결하는 물물교환 플랫폼입니다."],
      [
        "백엔드 팀장으로서 ",
        { text: "DDD·헥사고날 아키텍처 기반 멀티 모듈 시스템", emphasis: "bold" },
        "을 설계하고, AI 추천, 실시간 채팅, 위치 검색, 다중 데이터 저장소, 파일 스토리지, CI/CD 전반을 개발·운영했습니다.",
      ],
      [
        "App Store와 Google Play에 배포해 ",
        { text: "회원 136명, 등록 물품 157개, 진행 거래 83건", emphasis: "bold" },
        "의 실운영 데이터를 확보했습니다.",
      ],
    ],
    facts: [
      { label: "개발", value: "2025.02 — 2026.06" },
      { label: "참여", value: "7인 팀" },
      { label: "역할", value: "백엔드 팀장 · 아키텍처 설계 · 운영" },
    ],
    links: [],
    techGroups: [
      { label: "백엔드", items: ["Java", "Spring Boot", "DDD", "Hexagonal Architecture", "Multi-module"] },
      { label: "데이터", items: ["PostgreSQL", "PostGIS", "PGVector", "MongoDB", "Redis"] },
      { label: "실시간·AI", items: ["WebSocket", "Vertex AI"] },
    ],
    slides: placeholderSlides("romrom"),
    panel: {
      kind: "figures",
      title: "실운영 데이터",
      figures: [
        { value: "136", label: "회원" },
        { value: "157", label: "등록 물품" },
        { value: "83", label: "진행 거래" },
      ],
    },
    detailGroups: [
      {
        title: "백엔드 설계",
        rows: [
          { label: "아키텍처", summary: "DDD · 헥사고날 · 멀티 모듈", body: "DDD·헥사고날 아키텍처 기반의 멀티 모듈 시스템을 설계했습니다." },
          { label: "데이터 저장소", summary: "PostgreSQL · MongoDB · Redis", body: "용도에 맞게 여러 데이터 저장소를 함께 운영했습니다." },
          { label: "CI/CD · 스토리지", summary: "배포와 파일 저장", body: "파일 스토리지와 CI/CD를 구성하고 운영했습니다." },
        ],
      },
      {
        title: "핵심 기능",
        rows: [
          { label: "AI 추천", summary: "Vertex AI · PGVector", body: "AI 추천 기능을 개발했습니다." },
          { label: "실시간 채팅", summary: "WebSocket", body: "WebSocket 기반 실시간 채팅을 개발했습니다." },
          { label: "위치 검색", summary: "PostGIS", body: "PostGIS를 활용한 위치 기반 검색을 개발했습니다." },
        ],
      },
    ],
  },
];
