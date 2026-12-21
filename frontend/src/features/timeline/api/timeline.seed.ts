import type { TimelineItem } from "../model/types";
import type { YearMonth } from "../model/yearMonth";

// 렌더 중 new Date()를 쓸 수 없어(cacheComponents) 기준 달은 상수다
export const timelineAsOf: YearMonth = { year: 2026, month: 12 };

export const timelineSeed: readonly TimelineItem[] = [
  { id: "targit-developer", label: "타킷주식회사 개발자", category: "career", start: { year: 2026, month: 1 }, end: "ongoing", tier: "major", periodLabel: "2026.01 — 현재" },
  { id: "waitee-plus", label: "웨이티 플러스", category: "project", start: { year: 2026, month: 1 }, end: "ongoing", tier: "major", periodLabel: "2026.01 — 현재" },
  { id: "romrom", label: "롬롬 (RomRom)", category: "project", start: { year: 2025, month: 2 }, end: { year: 2026, month: 6 }, tier: "major", periodLabel: "2025.02 — 2026.06 · 백엔드 팀장" },
  { id: "autory", label: "Autory", category: "activity", start: { year: 2022, month: 3 }, end: { year: 2023, month: 12 }, tier: "all", periodLabel: "2022 — 2023" },
  { id: "arom-lead-mentor", label: "‘아롬’ 리드멘토", category: "activity", start: { year: 2024, month: 9 }, end: { year: 2024, month: 12 }, tier: "major", periodLabel: "2024.2학기" },
  { id: "codegate-finals", label: "CODEGATE 본선", category: "activity", start: { year: 2026, month: 7 }, end: { year: 2026, month: 7 }, tier: "major", periodLabel: "2026.07" },
  { id: "gdg-hackathon", label: "GDG 해커톤 1위", category: "activity", start: { year: 2026, month: 8 }, end: { year: 2026, month: 8 }, tier: "major", periodLabel: "2026.08" },
  { id: "seoultech-architecture", label: "서울과학기술대학교 건축공학과", category: "education", start: { year: 2020, month: 3 }, end: { year: 2022, month: 2 }, tier: "all", periodLabel: "2020.03 — 2022.02" },
  { id: "sejong-computer-engineering", label: "세종대학교 컴퓨터공학과", category: "education", start: { year: 2022, month: 3 }, end: "ongoing", tier: "all", periodLabel: "2022.03 — 현재" },
  { id: "private-tutoring", label: "개인 과외", category: "career", start: { year: 2020, month: 3 }, end: "ongoing", tier: "all", periodLabel: "2020.03 — 현재" },
  { id: "ces-sjsu-training", label: "CES & SJSU 연수", category: "activity", start: { year: 2027, month: 1 }, end: { year: 2027, month: 1 }, tier: "all", periodLabel: "2027.01 (예정)" },
];
