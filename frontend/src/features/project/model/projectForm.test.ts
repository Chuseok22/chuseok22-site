import { describe, expect, it } from "vitest";
import { toProjectFormValues, toProjectRequest } from "./projectForm";
import type { Project } from "./types";

const project: Project = {
  id: "1",
  kicker: "앱",
  title: "제목",
  paragraphs: [["글 ", { text: "굵게", emphasis: "bold" }]],
  facts: [{ label: "기간", value: "2026" }],
  links: [{ label: "사이트", href: "https://example.com" }],
  techGroups: [{ label: "앱", items: ["React"] }],
  slides: [
    { caption: "홈", alt: "홈 화면", imageUrl: "/media/public/a.png", storedFileId: "file" },
    { caption: "준비 중", alt: "자리", imageUrl: null, storedFileId: null },
  ],
  panel: { kind: "figures", title: "숫자", figures: [{ label: "회원", value: "136" }] },
  detailGroups: [{ title: "설계", rows: [{ label: "구조", summary: "요약", body: "내용" }] }],
};

describe("프로젝트 폼 값", () => {
  it("고치지 않고 저장하면 받은 내용이 그대로 나간다", () => {
    const { kicker, title, paragraphs, facts, links, techGroups, panel, detailGroups } = project;
    expect(toProjectRequest(toProjectFormValues(project))).toEqual({
      kicker,
      title,
      paragraphs,
      facts,
      links,
      techGroups,
      panel,
      detailGroups,
      slides: [
        { caption: "홈", alt: "홈 화면", storedFileId: "file" },
        { caption: "준비 중", alt: "자리", storedFileId: null },
      ],
    });
  });

  it("패널 종류를 바꾸면 쓴 줄이 새 모양으로 나가고, 쓰지 않으면 빠진다", () => {
    const values = toProjectFormValues(project);
    const request = (kind: "none" | "scope") => toProjectRequest({ ...values, panel: { ...values.panel, kind } });
    expect(request("scope").panel).toEqual({ kind: "scope", title: "숫자", rows: [{ label: "회원", value: "136" }] });
    expect(request("none").panel).toBeUndefined();
  });
});
