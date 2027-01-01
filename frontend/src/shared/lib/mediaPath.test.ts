import { describe, expect, it } from "vitest";
import { isMediaKey, toMediaPath } from "./mediaPath";

const key = "4a/4a788426-b129-4c94-9733-c80f297ffebe.jpg";

describe("toMediaPath", () => {
  it.each(["https://api.example.com/media", "http://localhost:8080/media", "https://example.com/backend/media", "/media"])(
    "기준 주소가 %s여도 같은 경로가 된다",
    (baseUrl) => {
      expect(toMediaPath(`${baseUrl}/public/${key}`)).toBe(`/media/public/${key}`);
    },
  );
});

describe("isMediaKey", () => {
  it("서버가 만든 이름을 받는다", () => {
    expect(isMediaKey(key)).toBe(true);
  });

  it.each(["", "../../api/profile", `4a/../${key}`, "4a/a.jpg", `${key}?x=1`, key.replace("jpg", "svg")])("%s는 거절한다", (value) => {
    expect(isMediaKey(value)).toBe(false);
  });
});
