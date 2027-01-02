import { describe, expect, it } from "vitest";
import { findNextProject, toProjectImages, toSummaryTech } from "./projectView";
import type { Project } from "./types";

const withId = (id: string) => ({ id }) as Project;

describe("findNextProject", () => {
  const projects = ["a", "b", "c"].map(withId);

  it("순서대로 다음이고, 마지막 다음은 처음이다", () => {
    expect(findNextProject(projects, "a")?.id).toBe("b");
    expect(findNextProject(projects, "c")?.id).toBe("a");
  });

  it("하나뿐이거나 없으면 다음이 없다", () => {
    expect(findNextProject([withId("a")], "a")).toBeNull();
    expect(findNextProject([], "a")).toBeNull();
  });
});

describe("toProjectImages", () => {
  it("그림이 있는 캡처만 남긴다", () => {
    const empty = { caption: "준비 중", alt: "자리", imageUrl: null, width: null, height: null, storedFileId: null };
    const filled = { caption: "홈", alt: "홈 화면", imageUrl: "/a.png", width: 9, height: 16, storedFileId: "file" };
    expect(toProjectImages([empty, filled])).toEqual([{ url: "/a.png", width: 9, height: 16, caption: "홈", alt: "홈 화면" }]);
  });
});

describe("toSummaryTech", () => {
  it("묶음을 넘어 앞의 세 개만 쓴다", () => {
    const groups = [
      { label: "앱", items: ["React", "TypeScript"] },
      { label: "배포", items: ["Fastlane", "iOS"] },
    ];
    expect(toSummaryTech(groups)).toBe("React, TypeScript, Fastlane");
    expect(toSummaryTech([])).toBe("");
  });
});
