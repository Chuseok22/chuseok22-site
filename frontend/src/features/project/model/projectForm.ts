import type { DetailRow } from "@/shared/lib/detailRow";
import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { RichText } from "@/shared/lib/richText";
import type { SizedImage } from "@/shared/lib/storedImage";
import type { LabeledValue, Project, ProjectPanel } from "./types";

export interface SlideFormValues {
  caption: string;
  alt: string;
  image: SizedImage | null;
}

export interface ProjectFormValues {
  slug: string;
  kicker: string;
  title: string;
  englishName: string;
  summary: string;
  role: string;
  achievement: string;
  workTitle: string;
  workItems: { text: string }[];
  // 줄 목록은 객체여야 순서를 바꿀 수 있어 본문을 한 겹 감싼다
  paragraphs: { text: RichText }[];
  facts: LabeledValue[];
  links: { label: string; href: string }[];
  techGroups: { label: string; items: string[] }[];
  slides: SlideFormValues[];
  // 종류를 바꿔도 쓴 글이 남게 두 종류가 같은 칸을 쓴다
  panel: { kind: "none" | ProjectPanel["kind"]; title: string; rows: LabeledValue[] };
  detailGroups: { title: string; rows: DetailRow[] }[];
}

export const projectAdminPath = "/admin/projects";

export const emptyLabeledValue: LabeledValue = { label: "", value: "" };
export const emptyProject: ProjectFormValues = {
  slug: "",
  kicker: "",
  title: "",
  englishName: "",
  summary: "",
  role: "",
  achievement: "",
  workTitle: "",
  workItems: [{ text: "" }],
  paragraphs: [{ text: [] }],
  facts: [],
  links: [],
  techGroups: [],
  slides: [],
  panel: { kind: "none", title: "", rows: [emptyLabeledValue] },
  detailGroups: [],
};

// 백엔드 검증과 같은 길이와 개수다
export const maxWorkItems = 3;
export const projectMaxLength = {
  kicker: 100,
  title: 200,
  englishName: 100,
  summary: 200,
  role: 100,
  achievement: 200,
  workTitle: 100,
  workItem: 200,
  label: 100,
  value: 300,
  href: 500,
  caption: 200,
  alt: 300,
};

export function toProjectFormValues(project: Project): ProjectFormValues {
  const { slug, kicker, title, englishName, summary, role, achievement, workTitle, workItems } = project;
  const { paragraphs, facts, links, techGroups, slides, panel, detailGroups } = project;
  return {
    slug,
    kicker,
    // 제목은 한 줄 입력이다. 줄을 나눠 저장한 이전 제목이 붙지 않게 띄어 쓴다
    title: toOneLine(title),
    englishName: englishName ?? "",
    summary,
    role,
    achievement: achievement ?? "",
    workTitle,
    workItems: workItems.length > 0 ? workItems.map((text) => ({ text })) : emptyProject.workItems,
    paragraphs: paragraphs.map((text) => ({ text })),
    facts: [...facts],
    links: [...links],
    techGroups: techGroups.map(({ label, items }) => ({ label, items: [...items] })),
    slides: slides.map(({ caption, alt, imageUrl, width, height, storedFileId }) => ({
      caption,
      alt,
      image: imageUrl && storedFileId && width && height ? { url: imageUrl, storedFileId, width, height } : null,
    })),
    panel: panel
      ? { kind: panel.kind, title: panel.title, rows: [...(panel.kind === "scope" ? panel.rows : panel.figures)] }
      : emptyProject.panel,
    detailGroups: detailGroups.map((group) => ({ title: group.title, rows: [...group.rows] })),
  };
}

// 미리보기가 공개 화면과 같은 모양으로 그린다
export function toProjectDraft({ workItems, paragraphs, slides, panel, ...fields }: ProjectFormValues): Omit<Project, "id"> {
  return {
    ...fields,
    workItems: workItems.map(({ text }) => text),
    paragraphs: paragraphs.map(({ text }) => text),
    slides: slides.map(({ caption, alt, image }) => ({
      caption,
      alt,
      imageUrl: image?.url ?? null,
      width: image?.width ?? null,
      height: image?.height ?? null,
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
  return [...(title.trim() ? [] : ["묶음 제목"]), ...(rows.length === 0 || hasBlankRow ? ["세부 항목"] : [])];
}

function toOneLine(title: string): string {
  return title.replace(/\s+/g, " ");
}

// 프로젝트마다 글, 목록의 요약, 화면 캡처를 센다
export function getProjectStatus(projects: readonly Project[]): ContentStatus {
  if (projects.length === 0) return { filled: 0, total: 1, missing: ["프로젝트를 아직 쓰지 않았습니다"] };
  const missing = projects.flatMap((project) => {
    const title = toOneLine(project.title);
    const { summary, role, workTitle, workItems, slides } = project;
    return [
      ...(summary && role && workTitle && workItems.length > 0 ? [] : [`${title}: 목록에 보이는 요약이 비어 있습니다`]),
      ...(slides.some(({ imageUrl }) => imageUrl) ? [] : [`${title}: 화면 캡처가 없습니다`]),
    ];
  });
  const total = projects.length * 3;
  return { filled: total - missing.length, total, missing };
}
