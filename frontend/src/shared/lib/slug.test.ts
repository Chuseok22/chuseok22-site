import { describe, expect, it } from "vitest";
import { isSlug, suggestSlug } from "./slug";

describe("isSlug", () => {
  it.each(["smtp-pop3-imap", "2", "20260727", "a".repeat(100)])("%s는 주소다", (slug) => {
    expect(isSlug(slug)).toBe(true);
  });

  it.each(["", "Whisper", "a--b", "-a", "a-", "%2e%2e", "..", "a/b", "한글", "a".repeat(101)])("%s는 주소가 아니다", (slug) => {
    expect(isSlug(slug)).toBe(false);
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
