import type { AccordionRow } from "@/shared/lib/accordionRow";
import type { ContentStatus } from "@/shared/lib/contentStatus";
import { type RichText, toPlainText } from "@/shared/lib/richText";
import type { CareerEntry, CareerStat } from "./types";

export interface CareerFeatureFormValues {
  title: string;
  body: RichText;
  statsTitle: string;
  stats: CareerStat[];
  rows: AccordionRow[];
}

export interface CareerFormValues {
  organization: string;
  role: string;
  employer: string;
  period: string;
  features: CareerFeatureFormValues[];
}

export const careerAdminPath = "/admin/career";

export const emptyCareerStat: CareerStat = { value: "", label: "" };
export const emptyCareerFeature: CareerFeatureFormValues = { title: "", body: [], statsTitle: "", stats: [], rows: [] };
export const emptyCareer: CareerFormValues = {
  organization: "",
  role: "",
  employer: "",
  period: "",
  features: [emptyCareerFeature],
};

export function toCareerFormValues({ organization, role, employer, period, features }: CareerEntry): CareerFormValues {
  return {
    organization,
    role,
    employer,
    period,
    features: features.map(({ title, body, statsTitle = "", stats = [], rows }) => ({
      title,
      body,
      statsTitle,
      stats: [...stats],
      rows: [...rows],
    })),
  };
}

// 백엔드 검증과 같은 길이다
export const careerMaxLength = { organization: 100, role: 100, employer: 100, period: 50 };
export const careerFeatureMaxLength = { title: 200, body: 2000, statsTitle: 100, statValue: 50, statLabel: 100 };

// 백엔드가 저장을 거절할 입력의 이름
export function findFeatureProblems({ title, body, stats, rows }: CareerFeatureFormValues): string[] {
  const bodyText = toPlainText(body);
  return [
    ...(isBlank(title) ? ["제목"] : []),
    ...(isBlank(bodyText) ? ["본문"] : []),
    ...(bodyText.length > careerFeatureMaxLength.body ? [`본문 ${careerFeatureMaxLength.body}자 초과`] : []),
    ...(stats.some(({ value, label }) => isBlank(value) || isBlank(label)) ? ["숫자"] : []),
    ...(rows.some(({ label, summary, body: copy }) => [label, summary, copy].some(isBlank)) ? ["펼침 항목"] : []),
  ];
}

function isBlank(text: string): boolean {
  return text.trim() === "";
}

export function getCareerStatus(entries: readonly CareerEntry[]): ContentStatus {
  if (entries.length === 0) return { filled: 0, total: 1, missing: ["경력을 아직 쓰지 않았습니다"] };
  return { filled: entries.length, total: entries.length, missing: [] };
}
