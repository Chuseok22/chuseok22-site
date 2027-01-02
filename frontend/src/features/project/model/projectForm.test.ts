import { describe, expect, it } from "vitest";
import { getProjectStatus, toProjectFormValues, toProjectRequest } from "./projectForm";
import type { Project } from "./types";

const project: Project = {
  id: "1",
  slug: "title",
  kicker: "앱",
  title: "제목",
  englishName: "Title",
  summary: "한 줄 설명",
  role: "3인 팀",
  achievement: "성과",
  workTitle: "앱 개발",
  workItems: ["주문", "결제"],
  paragraphs: [["글 ", { text: "굵게", emphasis: "bold" }]],
  facts: [{ label: "기간", value: "2026" }],
  links: [{ label: "사이트", href: "https://example.com" }],
  techGroups: [{ label: "앱", items: ["React"] }],
  slides: [
    { caption: "홈", alt: "홈 화면", imageUrl: "/media/public/a.png", width: 9, height: 16, storedFileId: "file" },
    { caption: "준비 중", alt: "자리", imageUrl: null, width: null, height: null, storedFileId: null },
  ],
  panel: { kind: "figures", title: "숫자", figures: [{ label: "회원", value: "136" }] },
  content: "## 설계\n\n내용",
  contentImages: [],
};

describe("프로젝트 폼 값", () => {
  it("고치지 않고 저장하면 받은 내용이 그대로 나간다", () => {
    const { id, contentImages } = project;
    expect({ ...toProjectRequest(toProjectFormValues(project)), id, contentImages }).toEqual({
      ...project,
      slides: [
        { caption: "홈", alt: "홈 화면", storedFileId: "file" },
        { caption: "준비 중", alt: "자리", storedFileId: null },
      ],
    });
  });

  it("두 줄로 저장한 이전 이름은 붙지 않고 한 줄이 된다", () => {
    expect(toProjectFormValues({ ...project, title: "웨이티 플러스\n(Waitee+)" }).title).toBe("웨이티 플러스 (Waitee+)");
  });

  it("패널 종류를 바꾸면 쓴 줄이 새 모양으로 나가고, 쓰지 않으면 빠진다", () => {
    const values = toProjectFormValues(project);
    const request = (kind: "none" | "scope") => toProjectRequest({ ...values, panel: { ...values.panel, kind } });
    expect(request("scope").panel).toEqual({ kind: "scope", title: "숫자", rows: [{ label: "회원", value: "136" }] });
    expect(request("none").panel).toBeUndefined();
  });
});

describe("채울 것", () => {
  it("요약이 빈 프로젝트와 그림이 없는 프로젝트를 알린다", () => {
    const old = { ...project, title: "옛것", summary: "", role: "", workTitle: "", workItems: [], slides: [] };
    expect(getProjectStatus([project, old])).toEqual({
      filled: 4,
      total: 6,
      missing: ["옛것: 목록에 보이는 요약이 비어 있습니다", "옛것: 화면 캡처가 없습니다"],
    });
  });
});
