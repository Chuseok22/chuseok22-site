import { describe, expect, it } from "vitest";
import { toExternalLinks } from "./externalLinks";
import type { Profile } from "./types";

const baseProfile: Profile = {
  name: "테스트",
  englishName: "Test",
  role: "Engineer",
  introLines: ["첫 줄", "둘째 줄"],
  avatarUrl: null,
  avatarFileId: null,
};

describe("toExternalLinks", () => {
  it("GitHub, LinkedIn, 이메일 순서로 돌려준다", () => {
    const links = toExternalLinks({
      ...baseProfile,
      githubUrl: "https://github.com/example",
      linkedinUrl: "https://www.linkedin.com/in/example",
      email: "a@example.com",
    });
    expect(links.map((link) => link.kind)).toEqual(["github", "linkedin", "email"]);
  });

  it("이메일은 mailto: 주소로 만든다", () => {
    const [link] = toExternalLinks({ ...baseProfile, email: "a@example.com" });
    expect(link.href).toBe("mailto:a@example.com");
  });

  it("값이 없는 항목은 생략한다", () => {
    const links = toExternalLinks({ ...baseProfile, linkedinUrl: "https://www.linkedin.com/in/example" });
    expect(links).toHaveLength(1);
    expect(links[0].kind).toBe("linkedin");
  });

  it("모두 없으면 빈 배열이다", () => {
    expect(toExternalLinks(baseProfile)).toEqual([]);
  });
});
