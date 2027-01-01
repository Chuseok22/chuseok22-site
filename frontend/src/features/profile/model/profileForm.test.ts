import { describe, expect, it } from "vitest";
import { toProfileFormValues, toProfileRequest } from "./profileForm";
import type { Profile } from "./types";

const profile: Profile = {
  name: "테스트",
  englishName: "Test",
  role: "Engineer",
  introLines: ["첫 줄", "둘째 줄"],
  avatarUrl: "/media/public/a.jpg",
  avatarFileId: "file-1",
};

describe("toProfileRequest", () => {
  it("이름만 고쳐도 사진을 함께 보낸다", () => {
    expect(toProfileRequest({ ...toProfileFormValues(profile), name: "새 이름" })).toMatchObject({ name: "새 이름", avatarFileId: "file-1" });
  });

  it("사진을 빼면 null을 보낸다", () => {
    expect(toProfileRequest({ ...toProfileFormValues(profile), avatar: null }).avatarFileId).toBeNull();
  });
});
