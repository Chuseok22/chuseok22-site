import type { AccordionRow } from "@/shared/lib/accordionRow";
import type { RichText } from "@/shared/lib/richText";

export interface LabeledValue {
  label: string;
  value: string;
}

export interface ProjectSlide {
  caption: string;
  alt: string;
  // 캡처가 준비되기 전에는 null이고, 이때는 중립 패널을 그린다
  imageUrl: string | null;
  storedFileId: string | null;
}

// 화면 캡처가 준비되기 전에 첫 슬라이드 자리에 보여 주는 요약 패널이다
export type ProjectPanel =
  | { kind: "scope"; title: string; rows: readonly LabeledValue[] }
  | { kind: "figures"; title: string; figures: readonly LabeledValue[] };

export interface Project {
  id: string;
  kicker: string;
  title: string;
  paragraphs: readonly RichText[];
  facts: readonly LabeledValue[];
  links: readonly { label: string; href: string }[];
  techGroups: readonly { label: string; items: readonly string[] }[];
  slides: readonly ProjectSlide[];
  panel?: ProjectPanel;
  detailGroups: readonly { title: string; rows: readonly AccordionRow[] }[];
}
