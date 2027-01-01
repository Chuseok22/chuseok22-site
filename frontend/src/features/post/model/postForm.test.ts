import { describe, expect, it } from "vitest";
import { emptyPost, fromSeoulDateTime, suggestSlug, toPostRequest, toSeoulDateTime } from "./postForm";

describe("공개 시각", () => {
  it("한국 시각으로 바꾸고 되돌려도 같은 때다", () => {
    expect(toSeoulDateTime("2026-07-09T15:00:00Z")).toBe("2026-07-10T00:00");
    expect(new Date(fromSeoulDateTime("2026-07-10T00:00")).toISOString()).toBe("2026-07-09T15:00:00.000Z");
  });

  it("고친 시각만 보낸다", () => {
    const request = (publishedAt: string) => toPostRequest({ ...emptyPost, publishedAt }, "2026-07-10T00:00", true).publishedAt;
    expect(request("2026-07-10T00:00")).toBeNull();
    expect(request("")).toBeNull();
    expect(request("2026-07-11T00:00")).toBe("2026-07-11T00:00:00+09:00");
  });
});

describe("글자 썸네일", () => {
  it("제목이 비면 보내지 않는다", () => {
    const thumbnail = { heading: " ", detail: "설명", tone: "navy" } as const;
    expect(toPostRequest({ ...emptyPost, thumbnail }, "", false).thumbnail).toBeNull();
    expect(toPostRequest({ ...emptyPost, thumbnail: { ...thumbnail, heading: "제목" } }, "", false).thumbnail).toEqual({
      ...thumbnail,
      heading: "제목",
    });
  });
});

describe("주소 제안", () => {
  it.each([
    ["Docker bind mount의 UID/GID", "docker-bind-mount-uid-gid"],
    ["처음 사용해본 Git worktree", "git-worktree"],
    ["타임아웃 설계, 2번의 실패", ""],
    ["한글 제목", ""],
    ["", ""],
  ])("%s", (title, slug) => expect(suggestSlug(title)).toBe(slug));

  it("길이 제한에서 잘려도 하이픈으로 끝나지 않는다", () => {
    expect(suggestSlug(`${"a".repeat(99)} b`)).toBe("a".repeat(99));
  });
});
