import { describe, expect, it } from "vitest";
import { isPostSlug } from "./postPath";

describe("isPostSlug", () => {
  it.each(["smtp-pop3-imap", "2", "20260727", "a".repeat(100)])("%s는 글 주소다", (slug) => {
    expect(isPostSlug(slug)).toBe(true);
  });

  it.each(["", "Whisper", "a--b", "-a", "a-", "%2e%2e", "..", "a/b", "한글", "a".repeat(101)])("%s는 글 주소가 아니다", (slug) => {
    expect(isPostSlug(slug)).toBe(false);
  });
});
