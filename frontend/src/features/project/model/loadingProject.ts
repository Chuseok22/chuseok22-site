import type { Project } from "./types";

// 불러오는 동안 자리를 잡아 두는 내용. 화면에는 글 대신 막대가 보인다
export const loadingProject: Project = {
  id: "loading",
  slug: "loading",
  kicker: "분류",
  title: "프로젝트",
  englishName: null,
  summary: "프로젝트를 불러오고 있습니다",
  role: "역할",
  achievement: "불러오고 있습니다",
  workTitle: "한 일",
  workItems: ["불러오고 있습니다", "불러오고 있습니다"],
  paragraphs: Array.from({ length: 3 }, () => ["프로젝트를 불러오고 있습니다. ".repeat(6)]),
  facts: Array.from({ length: 3 }, () => ({ label: "역할", value: "불러오고 있습니다" })),
  links: [],
  techGroups: [{ label: "기술", items: ["불러오고 있습니다"] }],
  slides: [],
  panel: { kind: "scope", title: "담당 범위", rows: Array.from({ length: 4 }, () => ({ label: "이름", value: "내용" })) },
  detailGroups: Array.from({ length: 2 }, () => ({
    title: "상세",
    rows: Array.from({ length: 3 }, () => ({ label: "항목", summary: "", body: "불러오고 있습니다" })),
  })),
};
