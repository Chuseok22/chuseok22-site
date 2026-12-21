import type { ApproachItem } from "../model/types";

// 기존 사이트의 사실로 쓴 초안이다. 최종 문구는 사용자가 정한다.
export const approachSeed: readonly ApproachItem[] = [
  {
    title: "먼저 연락해서 협업을 만듭니다",
    body: [
      "웨이티 플러스는 서비스 운영사에 ",
      { text: "직접 콜드메일을 보내 협업을 성사", emphasis: "underline" },
      "시키면서 시작됐습니다. 기존 학식 주문 앱을 전면 리뉴얼해, 지금은 ",
      { text: "DAU 약 4,000명", emphasis: "underline" },
      " 규모의 실서비스를 지원합니다.",
    ],
  },
  {
    title: "설계한 서비스를 끝까지 운영합니다",
    body: [
      "롬롬에서는 백엔드 팀장으로 DDD·헥사고날 기반 멀티 모듈 시스템을 설계하고 App Store와 Google Play에 배포했습니다. ",
      { text: "회원 136명, 등록 물품 157개, 진행 거래 83건", emphasis: "underline" },
      "의 실운영 데이터를 확보했습니다.",
    ],
  },
  {
    title: "개발부터 배포까지 한 사람이 이어서 맡습니다",
    body: [
      "3인 팀의 유일한 개발자로서 ",
      { text: "아키텍처 설계, 결제·푸시·네이티브 SDK 연동, CI/CD와 스토어 배포", emphasis: "underline" },
      "까지 개발 전반을 담당했습니다.",
    ],
  },
  {
    title: "배운 것을 커리큘럼으로 나눕니다",
    body: [
      "IT 동아리 ‘아롬’에서 Spring Boot 기본 구조부터 심화까지 ",
      { text: "커리큘럼을 직접 제작", emphasis: "underline" },
      "하고, 수강생 약 30명을 지도하는 리드멘토로 활동했습니다.",
    ],
  },
];
