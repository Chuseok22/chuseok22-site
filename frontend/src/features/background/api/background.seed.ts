import type { Background } from "../model/types";

// 기존 사이트의 사실로 쓴 초안이다. 기관 로고 열은 자리표시자로 비워 둔다.
export const backgroundSeed: Background = {
  groups: [
    {
      title: "학력",
      rows: [
        { period: "2022.03 — 현재", title: "세종대학교 컴퓨터공학과" },
        { period: "2022.03 — 2023.02", title: "세종대학교 기계항공우주공학부", description: "컴퓨터공학과로 전과" },
        { period: "2020.03 — 2022.02", title: "서울과학기술대학교 건축공학과" },
        { period: "2017.03 — 2020.02", title: "동화고등학교", description: "졸업" },
      ],
    },
    {
      title: "활동",
      rows: [
        {
          period: "2027.01.05 — 01.17",
          title: "CES & San Jose State University 해외연수",
          description: "세종대학교 SW중심대학사업단 해외연수 프로그램 선발(2인)",
        },
        {
          period: "2026.07.21 — 07.22",
          title: "CODEGATE AI 스타트업 해커톤 본선",
          description: "3인 팀으로 무박 2일 동안 AI 기반 서비스 MVP를 개발",
        },
        {
          period: "2024.2학기",
          title: "IT 동아리 ‘아롬’ Spring Boot 심화반 리드멘토",
          description: "커리큘럼을 직접 제작하고 수강생 약 30명을 지도",
        },
        {
          period: "2022 — 2023",
          title: "Autory · 세종대 자동차제작 동아리",
          description: "자동차 제작·디지털 제어 파트, 2022 대학생 스마트 e모빌리티 경진대회 출전",
        },
      ],
    },
  ],
  qualifications: [
    { name: "SQLD", description: "SQL 개발자", issuer: "한국데이터산업진흥원", date: "2026.03.27" },
  ],
};
