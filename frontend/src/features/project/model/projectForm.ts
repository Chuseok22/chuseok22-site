import type { AccordionRow } from "@/shared/lib/accordionRow";
import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { RichText } from "@/shared/lib/richText";
import type { StoredImage } from "@/shared/lib/storedImage";
import type { LabeledValue, Project, ProjectPanel } from "./types";

export interface SlideFormValues {
  caption: string;
  alt: string;
  image: StoredImage | null;
}

export interface ProjectFormValues {
  kicker: string;
  title: string;
  // 줄 목록은 객체여야 순서를 바꿀 수 있어 본문을 한 겹 감싼다
  paragraphs: { text: RichText }[];
  facts: LabeledValue[];
  links: { label: string; href: string }[];
  techGroups: { label: string; items: string[] }[];
  slides: SlideFormValues[];
  // 종류를 바꿔도 쓴 글이 남게 두 종류가 같은 칸을 쓴다
  panel: { kind: "none" | ProjectPanel["kind"]; title: string; rows: LabeledValue[] };
  detailGroups: { title: string; rows: AccordionRow[] }[];
}

export const projectAdminPath = "/admin/projects";

export const emptyLabeledValue: LabeledValue = { label: "", value: "" };
export const emptyProject: ProjectFormValues = {
  kicker: "",
  title: "",
  paragraphs: [{ text: [] }],
  facts: [],
  links: [],
  techGroups: [],
  slides: [],
  panel: { kind: "none", title: "", rows: [emptyLabeledValue] },
  detailGroups: [],
};

// 백엔드 검증과 같은 길이다
export const projectMaxLength = {
  kicker: 100,
  title: 200,
  label: 100,
  value: 300,
  href: 500,
  caption: 200,
  alt: 300,
};

export function toProjectFormValues(project: Project): ProjectFormValues {
  const { kicker, title, paragraphs, facts, links, techGroups, slides, panel, detailGroups } = project;
  return {
    kicker,
    title,
    paragraphs: paragraphs.map((text) => ({ text })),
    facts: [...facts],
    links: [...links],
    techGroups: techGroups.map(({ label, items }) => ({ label, items: [...items] })),
    slides: slides.map(({ caption, alt, imageUrl, storedFileId }) => ({
      caption,
      alt,
      image: imageUrl && storedFileId ? { url: imageUrl, storedFileId } : null,
    })),
    panel: panel
      ? { kind: panel.kind, title: panel.title, rows: [...(panel.kind === "scope" ? panel.rows : panel.figures)] }
      : emptyProject.panel,
    detailGroups: detailGroups.map((group) => ({ title: group.title, rows: [...group.rows] })),
  };
}

// 미리보기가 공개 화면과 같은 모양으로 그린다
export function toProjectDraft({ paragraphs, slides, panel, ...fields }: ProjectFormValues): Omit<Project, "id"> {
  return {
    ...fields,
    paragraphs: paragraphs.map(({ text }) => text),
    slides: slides.map(({ caption, alt, image }) => ({
      caption,
      alt,
      imageUrl: image?.url ?? null,
      storedFileId: image?.storedFileId ?? null,
    })),
    panel: toPanel(panel),
  };
}

export function toProjectRequest(values: ProjectFormValues) {
  const draft = toProjectDraft(values);
  return { ...draft, slides: draft.slides.map(({ caption, alt, storedFileId }) => ({ caption, alt, storedFileId })) };
}

function toPanel({ kind, title, rows }: ProjectFormValues["panel"]): ProjectPanel | undefined {
  if (kind === "none") return undefined;
  return kind === "scope" ? { kind, title, rows } : { kind, title, figures: rows };
}

// 저장을 막는 빈 입력의 이름. 접힌 줄에도 보여 준다
export function findSlideProblems({ caption, alt }: SlideFormValues): string[] {
  return [...(caption.trim() ? [] : ["설명"]), ...(alt.trim() ? [] : ["대체 글"])];
}

export function findDetailGroupProblems({ title, rows }: ProjectFormValues["detailGroups"][number]): string[] {
  const hasBlankRow = rows.some(({ label, summary, body }) => !label.trim() || !summary.trim() || !body.trim());
  return [...(title.trim() ? [] : ["묶음 제목"]), ...(rows.length === 0 || hasBlankRow ? ["펼침 항목"] : [])];
}

// 프로젝트마다 글과 화면 캡처를 센다
export function getProjectStatus(projects: readonly Project[]): ContentStatus {
  if (projects.length === 0) return { filled: 0, total: 1, missing: ["프로젝트를 아직 쓰지 않았습니다"] };
  const withoutImages = projects.filter(({ slides }) => !slides.some(({ imageUrl }) => imageUrl));
  return {
    filled: projects.length * 2 - withoutImages.length,
    total: projects.length * 2,
    missing: withoutImages.map(({ title }) => `${title.replace(/\s+/g, " ")}: 화면 캡처가 없습니다`),
  };
}
