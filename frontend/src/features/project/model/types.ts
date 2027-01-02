import type { RichText } from "@/shared/lib/richText";
import type { SizedImage } from "@/shared/lib/storedImage";

export interface LabeledValue {
  label: string;
  value: string;
}

export interface ProjectSlide {
  caption: string;
  alt: string;
  // 캡처가 준비되기 전에는 모두 null이고, 공개 화면에 보이지 않는다
  imageUrl: string | null;
  width: number | null;
  height: number | null;
  storedFileId: string | null;
}

// 그림이 있는 화면 캡처가 하나도 없을 때 그 자리에 보여 주는 요약 패널이다
export type ProjectPanel =
  | { kind: "scope"; title: string; rows: readonly LabeledValue[] }
  | { kind: "figures"; title: string; figures: readonly LabeledValue[] };

export interface Project {
  id: string;
  // 상세 화면의 주소
  slug: string;
  kicker: string;
  title: string;
  englishName: string | null;
  // 한 줄 설명. 이 항목이 생기기 전에 저장한 프로젝트는 비어 있을 수 있다. role, workTitle, workItems도 같다
  summary: string;
  role: string;
  achievement: string | null;
  workTitle: string;
  workItems: readonly string[];
  paragraphs: readonly RichText[];
  facts: readonly LabeledValue[];
  links: readonly { label: string; href: string }[];
  techGroups: readonly { label: string; items: readonly string[] }[];
  slides: readonly ProjectSlide[];
  panel?: ProjectPanel;
  // 상세 화면의 이야기. 마크다운이고, 아직 쓰지 않았으면 비어 있다
  content: string;
  // content가 media:<storedFileId>로 가리키는 이미지
  contentImages: readonly SizedImage[];
}
